import mongoose from 'mongoose';

const maintenanceTaskSchema = new mongoose.Schema(
  {
    machine: { type: mongoose.Schema.Types.ObjectId, ref: 'Machine' },
    machineId: String,
    title: { type: String, required: true },
    engineer: String,
    status: { type: String, enum: ['Upcoming', 'In Progress', 'Completed'], default: 'Upcoming' },
    due: String,
    detail: String,
  },
  { timestamps: true },
);

export default mongoose.model('MaintenanceTask', maintenanceTaskSchema);
