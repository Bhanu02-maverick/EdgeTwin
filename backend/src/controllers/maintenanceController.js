import MaintenanceTask from '../models/MaintenanceTask.js';
import AuditLog from '../models/AuditLog.js';
import { emitEvent } from '../socket/index.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listMaintenance = asyncHandler(async (_req, res) => res.json(await MaintenanceTask.find().sort({ createdAt: -1 })));
export const createMaintenance = asyncHandler(async (req, res) => {
  const task = await MaintenanceTask.create(req.body);
  await AuditLog.create({ action: 'MAINTENANCE_CREATED', entity: 'MaintenanceTask', entityId: String(task._id), metadata: { machineId: task.machineId } });
  emitEvent('maintenance-created', task);
  res.status(201).json(task);
});
export const updateMaintenance = asyncHandler(async (req, res) => res.json(await MaintenanceTask.findByIdAndUpdate(req.params.id, req.body, { new: true })));
export const deleteMaintenance = asyncHandler(async (req, res) => {
  await MaintenanceTask.findByIdAndDelete(req.params.id);
  res.status(204).send();
});
