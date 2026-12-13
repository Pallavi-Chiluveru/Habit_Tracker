import { Router } from 'express';
import mongoose from 'mongoose';
import { requireAuth } from '../middleware/authMiddleware.js';

const resourceNames = ['habits', 'habit-logs', 'tasks', 'goals', 'milestones', 'study-sessions', 'subjects', 'custom-trackers', 'custom-tracker-entries', 'events'];
const schemas = {
 habits: { title: { type: String, required: true, maxlength: 120 }, emoji: { type: String, maxlength: 16 }, description: String, category: String, frequency: String, startDate: String, endDate: String, customWeekdays: [Number], active: Boolean, target: Number, logs: [String] },
 'habit-logs': { habitId: { type: String, required: true }, date: { type: String, required: true }, status: { type: String, enum: ['completed', 'missed', 'pending', 'planned'], required: true }, completed: Boolean, value: Number },
 tasks: { title: { type: String, required: true, maxlength: 180 }, description: String, date: String, priority: { type: String, enum: ['High','Medium','Low'] }, category: String, status: { type: String, enum: ['Pending','In Progress','Completed','Cancelled'] }, completed: Boolean, startTime: String, endTime: String, reminder: Boolean, recurring: String, linkedGoal: String },
 goals: { title: { type: String, required: true, maxlength: 180 }, description: String, startDate: String, targetDate: String, category: String, priority: String, targetValue: Number, unit: String, progress: { type: Number, min: 0, max: 100 }, status: { type: String, enum: ['Active','Completed','Paused','Archived','In progress','Not started'] }, milestones: [String] },
 milestones: { goalId: String, title: { type: String, required: true }, completed: Boolean, targetDate: String },
 'study-sessions': { subject: { type: String, required: true }, date: String, duration: { type: Number, min: 0 }, startTime: String, endTime: String, topic: String, notes: String, learned: String, nextTopic: String, difficulty: String, problems: Number },
 subjects: { title: { type: String, required: true }, category: String, targetHours: Number, progress: Number, topics: [String], kind: String },
 'custom-trackers': { title: { type: String, required: true }, category: String, trackerType: { type: String, enum: ['Whole number','Decimal number','Text','Rating','Yes/No'] }, unit: String, description: String, startDate: String, endDate: String, frequency: String, target: Number, fields: [String] },
 'custom-tracker-entries': { trackerId: { type: String, required: true }, date: String, value: { type: mongoose.Schema.Types.Mixed, required: true }, notes: String },
 events: { title: { type: String, required: true }, date: String, time: String, category: String, reminder: Boolean, description: String },
};
const router = Router();
router.use(requireAuth);
const localDate = (timezone) => {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: timezone || 'UTC', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
};
router.post('/habits/finalize-yesterday', async (req, res, next) => {
  try {
    const Habit = mongoose.model('Record_habits'); const Log = mongoose.model('Record_habit_logs');
    const yesterday = new Date(`${localDate(req.user.timezone)}T12:00:00Z`); yesterday.setUTCDate(yesterday.getUTCDate() - 1); const date = yesterday.toISOString().slice(0, 10); const weekday = yesterday.getUTCDay();
    const habits = await Habit.find({ user: req.user.id, active: { $ne: false } }).lean(); const ops = habits.filter(h => (!h.startDate || date >= h.startDate) && (!h.endDate || date <= h.endDate) && !(h.frequency === 'Weekdays' && [0, 6].includes(weekday)) && !(h.frequency === 'Weekends' && ![0, 6].includes(weekday)) && !(h.frequency === 'Custom days' && !(h.customWeekdays || []).includes(weekday))).map(h => ({ updateOne: { filter: { user: req.user.id, habitId: String(h._id), date }, update: { $setOnInsert: { status: 'missed' } }, upsert: true } }));
    if (ops.length) await Log.bulkWrite(ops, { ordered: false }); res.json({ date, finalized: ops.length });
  } catch (e) { next(e); }
});
router.put('/habits/:habitId/today', async (req, res, next) => {
  try {
    const date = localDate(req.user.timezone);
    if (req.body.date !== date) return res.status(409).json({ message: 'Only today’s habit status can be changed.' });
    if (!['completed', 'pending'].includes(req.body.status)) return res.status(400).json({ message: 'Today can only be marked completed or pending.' });
    const Habit = mongoose.model('Record_habits');
    const Log = mongoose.model('Record_habit_logs');
    const habit = await Habit.findOne({ _id: req.params.habitId, user: req.user.id });
    if (!habit) return res.status(404).json({ message: 'Habit not found.' });
    const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();
    const scheduled = (!habit.startDate || date >= habit.startDate) && (!habit.endDate || date <= habit.endDate) && !(habit.frequency === 'Weekdays' && [0, 6].includes(weekday)) && !(habit.frequency === 'Weekends' && ![0, 6].includes(weekday)) && !(habit.frequency === 'Custom days' && !(habit.customWeekdays || []).includes(weekday));
    if (!scheduled) return res.status(400).json({ message: 'This habit is not scheduled for today.' });
    const item = await Log.findOneAndUpdate({ user: req.user.id, habitId: habit.id, date }, { $set: { status: req.body.status } }, { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true });
    res.json({ item });
  } catch (e) { next(e); }
});
for (const resource of resourceNames) {
  const schema = new mongoose.Schema({ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, ...schemas[resource] }, { timestamps: true });
  if (resource === 'habit-logs') schema.index({ user: 1, habitId: 1, date: 1 }, { unique: true });
  const Model = mongoose.model(`Record_${resource.replaceAll('-', '_')}`, schema);
  const path = `/${resource}`;
  router.get(path, async (req, res, next) => { try { const items = await Model.find({ user: req.user.id }).sort({ date: 1, createdAt: -1 }).lean(); res.json({ items }); } catch (e) { next(e); } });
  router.post(path, async (req, res, next) => { try { if (resource === 'habit-logs') return res.status(403).json({ message: 'Habit statuses can only be changed for today.' }); const { _id, user, ...data } = req.body; if (!Object.keys(data).length) return res.status(400).json({ message: 'Provide record details.' }); const item = await Model.create({ ...data, user: req.user.id }); res.status(201).json({ item }); } catch (e) { next(e); } });
  router.patch(`${path}/:id`, async (req, res, next) => { try { if (resource === 'habit-logs') return res.status(403).json({ message: 'Historical habit records are immutable.' }); const { _id, user, ...data } = req.body; const item = await Model.findOneAndUpdate({ _id: req.params.id, user: req.user.id }, { $set: data }, { new: true, runValidators: true }); if (!item) return res.status(404).json({ message: 'Record not found.' }); res.json({ item }); } catch (e) { next(e); } });
  router.delete(`${path}/:id`, async (req, res, next) => { try { if (resource === 'habit-logs') return res.status(403).json({ message: 'Habit history cannot be deleted.' }); const result = await Model.deleteOne({ _id: req.params.id, user: req.user.id }); if (!result.deletedCount) return res.status(404).json({ message: 'Record not found.' }); res.json({ message: 'Record deleted.' }); } catch (e) { next(e); } });
}
export default router;
