import Machine from '../models/Machine.js';
import SensorReading from '../models/SensorReading.js';
import Prediction from '../models/Prediction.js';
import Alert from '../models/Alert.js';
import Notification from '../models/Notification.js';
import { emitEvent } from '../socket/index.js';
import { machineCodeFromSimulatorId, machineToClient, predictionToClient, sensorCards } from './machineMapper.js';
import { predictHealth } from './mlService.js';

const defaultComponents = [
  { name: 'Motor', status: 'Healthy', health: 92 },
  { name: 'Bearing', status: 'Healthy', health: 88 },
  { name: 'Gearbox', status: 'Healthy', health: 90 },
  { name: 'Cooling', status: 'Healthy', health: 94 },
  { name: 'Pump', status: 'Healthy', health: 91 },
  { name: 'Power Supply', status: 'Healthy', health: 96 },
];

const statusFromRisk = (risk) => {
  if (risk === 'Critical' || risk === 'High') return 'Critical';
  if (risk === 'Medium') return 'Warning';
  return 'Healthy';
};

export const ensureMachine = async (payload) => {
  const code = machineCodeFromSimulatorId(payload.machineId || payload.id || '1');
  let machine = await Machine.findOne({ code });
  if (!machine) {
    machine = await Machine.create({
      code,
      name: `Industrial Pump ${code.replace('machine-', 'M-')}`,
      type: payload.machine_type || 'Pump',
      category: 'Rotating Equipment',
      location: 'Pune Plant / Line 1',
      installationDate: new Date('2022-01-15'),
      lastMaintenance: new Date(),
      operatingHours: 12000 + Number(payload.machineId || 1) * 830,
      components: defaultComponents,
    });
  }
  return machine;
};

export const processTelemetry = async (payload) => {
  const machine = await ensureMachine(payload);
  const reading = await SensorReading.create({
    machine: machine._id,
    machineId: machine.code,
    machine_type: machine.type,
    temperature: payload.temperature,
    humidity: payload.humidity,
    voltage: payload.voltage,
    current: payload.current,
    rpm: payload.rpm,
    vibration: payload.vibration,
    pressure: payload.pressure ?? 30 + Math.random() * 5,
    energy: payload.energy ?? Number(((payload.voltage || 220) * (payload.current || 8) / 1000).toFixed(2)),
    frequency: payload.frequency ?? 49.8,
    raw: payload,
    timestamp: payload.timestamp || new Date(),
  });

  const ml = await predictHealth(reading, machine.type);
  const prediction = await Prediction.create({
    machine: machine._id,
    machineId: machine.code,
    prediction: ml.prediction,
    failureProbability: ml.failure_probability,
    healthScore: ml.health_score,
    riskLevel: ml.risk_level,
    confidence: ml.confidence,
    rul: ml.rul,
    explanation: [
      `Prediction source: ${ml.source}.`,
      `Vibration ${reading.vibration ?? 0} mm/s and temperature ${reading.temperature ?? 0} C were evaluated by the ML model.`,
      `Risk level returned by prediction service: ${ml.risk_level}.`,
    ],
    sourceReading: reading._id,
  });

  machine.healthScore = ml.health_score;
  machine.failureProbability = ml.failure_probability;
  machine.confidence = ml.confidence;
  machine.remainingUsefulLife = `${ml.rul} days`;
  machine.status = statusFromRisk(ml.risk_level);
  machine.components = machine.components.map((component) => ({
    ...(component.toObject?.() ?? component),
    status: component.name === 'Bearing' && ml.failure_probability > 50 ? 'Critical' : machine.status,
    health: Math.max(5, Math.round(ml.health_score - (component.name === 'Bearing' ? 8 : 0))),
  }));
  await machine.save();

  const threshold = Number(process.env.ALERT_FAILURE_THRESHOLD || 65);
  let alert;
  if (ml.failure_probability >= threshold) {
    alert = await Alert.create({
      machine: machine._id,
      machineId: machine.code,
      title: `${machine.name} failure probability is ${ml.failure_probability}%`,
      description: `ML prediction marked ${machine.name} as ${ml.risk_level}. Remaining useful life is ${ml.rul} days.`,
      severity: ml.failure_probability > 80 ? 'Critical' : 'Warning',
      time: 'Just now',
    });
    const notification = await Notification.create({
      title: 'Alert generated',
      message: alert.title,
      type: alert.severity.toLowerCase(),
    });
    emitEvent('alert-generated', alert);
    emitEvent('notification', notification);
  }

  emitEvent('sensor-update', { machineId: machine.code, reading, cards: sensorCards(reading) });
  emitEvent('prediction-update', predictionToClient(prediction));
  emitEvent('machine-status', machineToClient(machine));

  return { machine, reading, prediction, alert };
};
