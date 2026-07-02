import SensorReading from '../models/SensorReading.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { processTelemetry } from '../services/sensorPipelineService.js';
import { sensorCards } from '../services/machineMapper.js';

export const createSensorReading = asyncHandler(async (req, res) => {
  const result = await processTelemetry(req.body);
  res.status(201).json({ message: 'Telemetry processed', reading: result.reading, prediction: result.prediction, alert: result.alert });
});

export const getLiveSensors = asyncHandler(async (_req, res) => {
  const readings = await SensorReading.find().sort({ timestamp: -1 }).limit(40);
  const latest = readings[0];
  res.json({
    cards: sensorCards(latest),
    trend: readings.slice(0, 12).reverse().map((reading) => ({
      name: new Date(reading.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      value: Number(reading.vibration || 0),
    })),
  });
});

export const getMachineSensors = asyncHandler(async (req, res) => {
  const readings = await SensorReading.find({ machineId: req.params.machineId }).sort({ timestamp: -1 }).limit(100);
  res.json(readings);
});
