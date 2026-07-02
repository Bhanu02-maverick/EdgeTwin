import Setting from '../models/Setting.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getSettings = asyncHandler(async (_req, res) => {
  const settings = await Setting.find();
  res.json(settings.reduce((acc, item) => ({ ...acc, [item.key]: item.value }), {}));
});

export const updateSettings = asyncHandler(async (req, res) => {
  const entries = await Promise.all(Object.entries(req.body).map(([key, value]) => Setting.findOneAndUpdate({ key }, { value }, { upsert: true, new: true })));
  res.json(entries);
});
