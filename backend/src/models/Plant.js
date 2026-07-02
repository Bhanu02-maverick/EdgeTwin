import mongoose from 'mongoose';

const plantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    location: String,
    code: { type: String, unique: true, sparse: true },
  },
  { timestamps: true },
);

export default mongoose.model('Plant', plantSchema);
