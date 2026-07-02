import Alert from '../models/Alert.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listAlerts = asyncHandler(async (_req, res) => {
  const alerts = await Alert.find().sort({ createdAt: -1 });
  res.json(alerts.map((alert) => ({
    id: alert._id,
    severity: alert.severity,
    title: alert.title,
    description: alert.description,
    time: alert.time || alert.createdAt.toLocaleString(),
    machine: alert.machineId,
    status: alert.status,
  })));
});

export const createAlert = asyncHandler(async (req, res) => res.status(201).json(await Alert.create(req.body)));
export const updateAlert = asyncHandler(async (req, res) => res.json(await Alert.findByIdAndUpdate(req.params.id, req.body, { new: true })));
export const deleteAlert = asyncHandler(async (req, res) => {
  await Alert.findByIdAndDelete(req.params.id);
  res.status(204).send();
});
