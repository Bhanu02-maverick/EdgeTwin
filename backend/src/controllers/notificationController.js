import Notification from '../models/Notification.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listNotifications = asyncHandler(async (_req, res) => res.json(await Notification.find().sort({ createdAt: -1 }).limit(50)));
