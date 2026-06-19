import mongoose from 'mongoose';

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  budget: { type: String, required: true },
  timeline: { type: String, required: true },
  projectDetails: { type: String, required: true },
  aiScore: { type: String, enum: ['HOT', 'WARM', 'COLD', 'PENDING'], default: 'PENDING' },
  aiReason: { type: String, default: '' },
  status: { type: String, enum: ['new', 'contacted', 'converted', 'lost'], default: 'new' },
  notes: { type: String, default: '' }
}, { timestamps: true });

export default mongoose.model('Lead', leadSchema);
