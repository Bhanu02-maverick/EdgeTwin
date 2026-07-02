import mongoose from 'mongoose';

const settingSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true },
    value: Object,
  },
  { timestamps: true },
);

export default mongoose.model('Setting', settingSchema);
