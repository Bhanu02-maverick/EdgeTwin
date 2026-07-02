import Report from '../models/Report.js';
import AuditLog from '../models/AuditLog.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createReport = asyncHandler(async (req, res) => {
  const report = await Report.create({
    type: req.body.type || 'Machine Report',
    payload: req.body,
    downloadUrl: `/api/report/${Date.now()}`,
  });
  await AuditLog.create({ action: 'REPORT_GENERATED', entity: 'Report', entityId: String(report._id), metadata: { type: report.type } });
  res.status(201).json({ id: report._id, status: report.status, downloadUrl: report.downloadUrl });
});

export const getReport = asyncHandler(async (req, res) => {
  const report = await Report.findById(req.params.id);
  res.json(report);
});
