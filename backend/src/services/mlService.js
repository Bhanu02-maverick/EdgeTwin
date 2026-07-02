import axios from 'axios';
import { logger } from '../utils/logger.js';

export const toMlPayload = (reading, machineType = 'Pump') => ({
  machine_type: machineType,
  vibration_rms: Number(reading.vibration ?? reading.vibration_rms ?? 1.2),
  temperature_motor: Number(reading.temperature ?? reading.temperature_motor ?? 45),
  current_phase_avg: Number(reading.current ?? reading.current_phase_avg ?? 8),
  pressure_level: Number(reading.pressure ?? reading.pressure_level ?? 30),
  rpm: Number(reading.rpm ?? 1450),
  hours_since_maintenance: Number(reading.hours_since_maintenance ?? 180),
  ambient_temp: Number(reading.ambient_temp ?? reading.temperature ?? 29),
});

export const predictHealth = async (reading, machineType) => {
  const url = process.env.ML_API_URL || 'http://127.0.0.1:5001/predict';
  try {
    const { data } = await axios.post(url, toMlPayload(reading, machineType), { timeout: 6000 });
    logger.info(`REAL ML MODEL prediction used for ${reading.machineId || reading._id}`);
    return { ...data, source: 'REAL ML MODEL' };
  } catch (error) {
    logger.warn(`FALLBACK MODE prediction used because ML API is unavailable: ${error.message}`);
    const vibration = Number(reading.vibration || 0);
    const temperature = Number(reading.temperature || 0);
    const current = Number(reading.current || 0);
    const failureProbability = Math.max(5, Math.min(96, vibration * 10 + Math.max(0, temperature - 50) * 1.3 + Math.max(0, current - 10) * 2));
    return {
      prediction: failureProbability > 50 ? 1 : 0,
      failure_probability: Number(failureProbability.toFixed(2)),
      health_score: Number((100 - failureProbability).toFixed(2)),
      risk_level: failureProbability > 75 ? 'Critical' : failureProbability > 50 ? 'High' : failureProbability > 20 ? 'Medium' : 'Low',
      confidence: 88.5,
      rul: Math.max(1, Math.round((100 - failureProbability) / 4)),
      source: 'FALLBACK MODE',
    };
  }
};
