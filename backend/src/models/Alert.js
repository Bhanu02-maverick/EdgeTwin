import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema(
  {
    machine: { type: mongoose.Schema.Types.ObjectId, ref: 'Machine' },
    machineId: String,
    title: { type: String, required: true },
    description: String,
    severity: { type: String, enum: ['Critical', 'Warning', 'Information'], default: 'Information' },
    status: { type: String, enum: ['Open', 'Read', 'Resolved'], default: 'Open' },
    time: String,
  },
  { timestamps: true },
);

export default mongoose.model('Alert', alertSchema);
