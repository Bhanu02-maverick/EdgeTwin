import mongoose from 'mongoose';

const aiConversationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    messages: [{ role: String, content: String, createdAt: { type: Date, default: Date.now } }],
    references: Object,
  },
  { timestamps: true },
);

export default mongoose.model('AIConversation', aiConversationSchema);
