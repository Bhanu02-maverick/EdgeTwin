import Machine from '../models/Machine.js';
import SensorReading from '../models/SensorReading.js';
import Prediction from '../models/Prediction.js';
import MaintenanceTask from '../models/MaintenanceTask.js';
import Alert from '../models/Alert.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { machineToClient } from '../services/machineMapper.js';

export const listMachines = asyncHandler(async (_req, res) => {
  const machines = await Machine.find().sort({ failureProbability: -1 });
  res.json(machines.map(machineToClient));
});

export const getMachine = asyncHandler(async (req, res) => {
  const machine = await Machine.findOne({ code: req.params.id });
  if (!machine) {
    const error = new Error('Machine not found');
    error.statusCode = 404;
    throw error;
  }
  const latestReading = await SensorReading.findOne({ machineId: machine.code }).sort({ timestamp: -1 });
  const history = await Prediction.find({ machineId: machine.code }).sort({ createdAt: -1 }).limit(8);
  const maintenance = await MaintenanceTask.find({ machineId: machine.code }).sort({ createdAt: -1 }).limit(8);
  const alerts = await Alert.find({ machineId: machine.code, status: { $ne: 'Resolved' } }).sort({ createdAt: -1 }).limit(5);
  res.json({
    ...machineToClient(machine),
    sensors: {
      temperature: latestReading?.temperature || 0,
      vibration: latestReading?.vibration || 0,
      rpm: latestReading?.rpm || 0,
      current: latestReading?.current || 0,
      voltage: latestReading?.voltage || 0,
      pressure: latestReading?.pressure || 0,
    },
    history: history.reverse().map((item, index) => ({ name: `P${index + 1}`, value: Math.round(item.healthScore) })),
    predictionHistory: history.map((item, index) => ({ name: `P${index + 1}`, value: Math.round(item.failureProbability), risk: item.riskLevel })),
    trends: {
      temperature: [{ name: 'Now', value: latestReading?.temperature || 0 }],
      vibration: [{ name: 'Now', value: latestReading?.vibration || 0 }],
      pressure: [{ name: 'Now', value: latestReading?.pressure || 0 }],
      current: [{ name: 'Now', value: latestReading?.current || 0 }],
      energy: [{ name: 'Now', value: latestReading?.energy || 0 }],
    },
    maintenanceHistory: maintenance,
    currentAlerts: alerts,
    aiExplanation: history[0]?.explanation || [],
    repairRecommendations: ['Inspect bearing assembly', 'Verify motor alignment', 'Review lubrication schedule', 'Check cooling airflow and electrical load balance'],
    repairChecklist: ['Lockout/tagout machine', 'Inspect bearing housing', 'Collect vibration signature', 'Verify lubrication level', 'Run controlled restart test'],
    failureCause: history[0]?.riskLevel === 'Critical' ? 'High vibration and thermal drift indicate bearing degradation.' : 'No confirmed failure cause; continue monitoring.',
    expectedDowntime: history[0]?.failureProbability > 65 ? '4-6 hours' : 'Under 2 hours',
  });
});

export const createMachine = asyncHandler(async (req, res) => {
  const machine = await Machine.create(req.body);
  res.status(201).json(machineToClient(machine));
});

export const updateMachine = asyncHandler(async (req, res) => {
  const machine = await Machine.findOneAndUpdate({ code: req.params.id }, req.body, { new: true, runValidators: true });
  res.json(machineToClient(machine));
});

export const deleteMachine = asyncHandler(async (req, res) => {
  await Machine.findOneAndDelete({ code: req.params.id });
  res.status(204).send();
});
