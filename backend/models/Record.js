import mongoose from 'mongoose';
const schema = new mongoose.Schema({ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true } }, { timestamps: true, strict: false });
export default mongoose.model('Record', schema);
