import mongoose from 'mongoose';

const predictionSchema = new mongoose.Schema(
  {
    machine: { type: mongoose.Schema.Types.ObjectId, ref: 'Machine' },
    machineId: { type: String, required: true, index: true },
    prediction: Number,
    failureProbability: Number,
    healthScore: Number,
    riskLevel: String,
    confidence: Number,
    rul: Number,
    explanation: [String],
    sourceReading: { type: mongoose.Schema.Types.ObjectId, ref: 'SensorReading' },
  },
  { timestamps: true },
);

export default mongoose.model('Prediction', predictionSchema);
