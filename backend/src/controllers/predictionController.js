import Prediction from '../models/Prediction.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { processTelemetry } from '../services/sensorPipelineService.js';

export const createPrediction = asyncHandler(async (req, res) => {
  const result = await processTelemetry(req.body);
  res.status(201).json(result.prediction);
});

export const listPredictions = asyncHandler(async (_req, res) => {
  const predictions = await Prediction.find().sort({ createdAt: -1 }).limit(30);
  const latest = predictions[0];
  res.json({
    summary: {
      failureProbability: Math.round(latest?.failureProbability || 0),
      healthScore: Math.round(latest?.healthScore || 100),
      riskLevel: latest?.riskLevel || 'Low',
      confidenceScore: Math.round(latest?.confidence || 0),
      remainingUsefulLife: `${latest?.rul || 0} days`,
    },
    history: predictions.slice(0, 8).reverse().map((item, index) => ({ name: `Run ${index + 1}`, value: Math.round(item.failureProbability || 0) })),
    radar: [
      { name: 'Thermal', value: Math.round((latest?.failureProbability || 0) * 0.8) },
      { name: 'Vibration', value: Math.round(latest?.failureProbability || 0) },
      { name: 'Electrical', value: Math.round((latest?.failureProbability || 0) * 0.65) },
      { name: 'Load', value: Math.round((latest?.failureProbability || 0) * 0.7) },
      { name: 'Oil', value: Math.round((latest?.failureProbability || 0) * 0.55) },
    ],
    explanations: latest?.explanation || ['Waiting for live prediction data from ML service.'],
  });
});

export const getMachinePredictions = asyncHandler(async (req, res) => {
  const predictions = await Prediction.find({ machineId: req.params.machineId }).sort({ createdAt: -1 });
  res.json(predictions);
});
