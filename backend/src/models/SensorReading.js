import mongoose from 'mongoose';

const sensorReadingSchema = new mongoose.Schema(
  {
    machine: { type: mongoose.Schema.Types.ObjectId, ref: 'Machine' },
    machineId: { type: String, required: true, index: true },
    machine_type: { type: String, default: 'Pump' },
    temperature: Number,
    humidity: Number,
    voltage: Number,
    current: Number,
    rpm: Number,
    vibration: Number,
    pressure: Number,
    energy: Number,
    frequency: Number,
    raw: Object,
    timestamp: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true },
);

export default mongoose.model('SensorReading', sensorReadingSchema);
