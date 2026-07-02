import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
  {
    type: { type: String, required: true },
    status: { type: String, default: 'generated' },
    payload: Object,
    downloadUrl: String,
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true },
);

export default mongoose.model('Report', reportSchema);
