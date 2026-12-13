import { Router } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import { clearSession, issueSession, requireAuth } from '../middleware/authMiddleware.js';
const router = Router();
const validatedTimezone = (value) => {
 if (typeof value !== 'string' || !value) return null;
 try { new Intl.DateTimeFormat('en', { timeZone: value }); return value; } catch { return null; }
};
router.post('/register', async (req, res, next) => { try {
 const { name, email, password } = req.body || {};
 if (typeof name !== 'string' || !name.trim() || typeof email !== 'string' || !/^\S+@\S+\.\S+$/.test(email) || typeof password !== 'string' || password.length < 8) return res.status(400).json({ message: 'Enter your name, a valid email, and a password of at least 8 characters.' });
 if (await User.exists({ email: email.toLowerCase().trim() })) return res.status(409).json({ message: 'An account with this email already exists.' });
 const user = await User.create({ name: name.trim(), email: email.toLowerCase().trim(), password: await bcrypt.hash(password, 12), timezone: validatedTimezone(req.body.timezone) || 'UTC' }); const token = issueSession(res, user);
 res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email, preferences: user.preferences, timezone: user.timezone } });
 } catch (e) { next(e); } });
router.post('/login', async (req, res, next) => { try {
 const { email, password, timezone, remember } = req.body || {};
 if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) return res.status(400).json({ message: 'Enter your email and password.' });
 const user = await User.findOne({ email: email.toLowerCase().trim() }).select('+password');
 if (!user || !await bcrypt.compare(password, user.password)) return res.status(401).json({ message: 'Email or password is incorrect.' });
 const validTimezone = validatedTimezone(timezone);
 if (validTimezone && validTimezone !== user.timezone) { user.timezone = validTimezone; await user.save(); }
 const token = issueSession(res, user, remember === true); res.json({ token, user: { id: user.id, name: user.name, email: user.email, preferences: user.preferences, timezone: user.timezone } });
 } catch (e) { next(e); } });
router.post('/logout', (_req, res) => { clearSession(res); res.json({ message: 'Signed out.' }); });
router.get('/me', requireAuth, (req, res) => res.json({ user: req.user }));
router.patch('/me', requireAuth, async (req, res, next) => { try {
 const updates = {}; if (typeof req.body.name === 'string' && req.body.name.trim()) updates.name = req.body.name.trim();
 if (req.body.preferences?.theme && ['light','dark'].includes(req.body.preferences.theme)) updates['preferences.theme'] = req.body.preferences.theme;
 if (typeof req.body.preferences?.notifications === 'boolean') updates['preferences.notifications'] = req.body.preferences.notifications;
 if (typeof req.body.timezone === 'string') { try { new Intl.DateTimeFormat('en', { timeZone: req.body.timezone }); updates.timezone = req.body.timezone; } catch { return res.status(400).json({ message: 'Enter a valid IANA timezone.' }); } }
 const user = await User.findByIdAndUpdate(req.user.id, { $set: updates }, { new: true, runValidators: true }).select('_id name email preferences timezone'); res.json({ user });
 } catch (e) { next(e); } });
router.patch('/password', requireAuth, async (req, res, next) => { try {
 const user = await User.findById(req.user.id).select('+password');
 if (!await bcrypt.compare(req.body.currentPassword || '', user.password)) return res.status(400).json({ message: 'Current password is incorrect.' });
 if (typeof req.body.password !== 'string' || req.body.password.length < 8) return res.status(400).json({ message: 'New password must be at least 8 characters.' });
 user.password = await bcrypt.hash(req.body.password, 12); await user.save(); res.json({ message: 'Password updated.' });
 } catch (e) { next(e); } });
router.post('/forgot-password', (_req, res) => res.status(501).json({ message: 'Password reset is not configured. Add SMTP settings and a reset-token delivery service before enabling this feature.' }));
export default router;
