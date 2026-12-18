import mongoose from 'mongoose';
const questionSchema = new mongoose.Schema({
  subject: { type: String, required: true }, category: { type: String, default: 'General' },
  difficulty: { type: String, enum: ['easy','medium','hard'], default: 'easy' },
  q: { type: String, required: true }, o: { type: [String], validate: v => v.length === 4 },
  a: { type: Number, min: 0, max: 3, required: true }, ex: { type: String, default: '' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });
export default mongoose.model('Question', questionSchema);
