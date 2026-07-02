import mongoose from 'mongoose';

const componentSchema = new mongoose.Schema(
  {
    name: String,
    status: { type: String, default: 'Healthy' },
    health: { type: Number, default: 100 },
  },
  { _id: false },
);

const machineSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    type: { type: String, default: 'Pump' },
    category: { type: String, default: 'Rotating Equipment' },
    imageUrl: String,
    location: String,
    plant: { type: mongoose.Schema.Types.ObjectId, ref: 'Plant' },
    status: { type: String, enum: ['Healthy', 'Warning', 'Critical', 'Offline'], default: 'Healthy' },
    healthScore: { type: Number, default: 100 },
    failureProbability: { type: Number, default: 0 },
    confidence: { type: Number, default: 0 },
    remainingUsefulLife: { type: String, default: 'Unknown' },
    installationDate: Date,
    lastMaintenance: Date,
    operatingHours: { type: Number, default: 0 },
    components: { type: [componentSchema], default: [] },
  },
  { timestamps: true },
);

export default mongoose.model('Machine', machineSchema);
