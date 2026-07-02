import dotenv from 'dotenv';
dotenv.config();

import { connectDatabase } from '../config/db.js';
import User from '../models/User.js';
import Plant from '../models/Plant.js';
import Machine from '../models/Machine.js';
import MaintenanceTask from '../models/MaintenanceTask.js';
import Setting from '../models/Setting.js';
import AuditLog from '../models/AuditLog.js';
import SensorReading from '../models/SensorReading.js';
import { processTelemetry } from '../services/sensorPipelineService.js';
import { logger } from '../utils/logger.js';

const components = ['Motor', 'Bearing', 'Gearbox', 'Cooling', 'Pump', 'Power Supply'].map((name) => ({ name, status: 'Healthy', health: 90 }));

const machines = [
  ['machine-01', 'Industrial Pump M-01', 'Pump', 'Pune Plant / Line 1'],
  ['machine-02', 'CNC Mill CNC-24', 'CNC', 'Pune Plant / Line 3'],
  ['machine-03', 'Hydraulic Press HP-08', 'Press', 'Jamshedpur Plant / Stamping'],
  ['machine-04', 'Compressor CMP-17', 'Compressor', 'Sanand Plant / Utilities'],
  ['machine-05', 'Conveyor Drive CONV-05', 'Conveyor', 'Lucknow Plant / Assembly'],
];

const run = async () => {
  await connectDatabase();
  const existingUser = await User.findOne({ email: 'demo@edgetwin.ai' });
  if (!existingUser) {
    await User.create({ name: 'Aarav Mehta', email: 'demo@edgetwin.ai', password: 'demo1234', role: 'Admin' });
  }
  const plant = await Plant.findOneAndUpdate({ code: 'PUN' }, { name: 'Pune Smart Factory', location: 'Pune', code: 'PUN' }, { upsert: true, new: true });
  for (const [code, name, type, location] of machines) {
    await Machine.findOneAndUpdate(
      { code },
      { code, name, type, location, plant: plant._id, installationDate: new Date('2022-01-15'), lastMaintenance: new Date(), operatingHours: 12000, components },
      { upsert: true, new: true },
    );
  }
  await MaintenanceTask.findOneAndUpdate(
    { title: 'Bearing inspection', machineId: 'machine-01' },
    { title: 'Bearing inspection', machineId: 'machine-01', engineer: 'Neha Rao', status: 'Upcoming', due: 'Today 18:00', detail: 'Inspect bearing lubrication and alignment.' },
    { upsert: true },
  );
  await Setting.findOneAndUpdate({ key: 'alertThreshold' }, { value: { failureProbability: Number(process.env.ALERT_FAILURE_THRESHOLD || 65) } }, { upsert: true });
  await AuditLog.findOneAndUpdate(
    { action: 'SYSTEM_SEEDED', entity: 'System' },
    { action: 'SYSTEM_SEEDED', entity: 'System', metadata: { source: 'seed.js' } },
    { upsert: true },
  );

  if ((await SensorReading.countDocuments()) < 5) {
    for (let i = 1; i <= 5; i += 1) {
      await processTelemetry({
        machineId: i,
        temperature: 45 + i * 4,
        humidity: 52,
        voltage: 220,
        current: 8 + i,
        rpm: 1400 + i * 15,
        vibration: 1.1 + i * 0.55,
        pressure: 31 + i,
        timestamp: new Date(),
      });
    }
  }

  logger.info('Seed completed');
  process.exit(0);
};

run().catch((error) => {
  logger.error(error);
  process.exit(1);
});
