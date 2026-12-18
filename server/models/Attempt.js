import mongoose from 'mongoose';
const attemptSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: String, correct: Number, total: Number, percent: Number,
  details: [{ q: String, selected: Number, answer: Number, ex: String, options: [String] }]
}, { timestamps: true });
export default mongoose.model('Attempt', attemptSchema);
