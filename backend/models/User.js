import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  password: { type: String, required: true, minlength: 8, select: false },
  preferences: { theme: { type: String, enum: ['light', 'dark'], default: 'light' }, notifications: { type: Boolean, default: false } },
  timezone: { type: String, default: 'UTC', maxlength: 80 },
}, { timestamps: true });
export default mongoose.model('User', userSchema);
