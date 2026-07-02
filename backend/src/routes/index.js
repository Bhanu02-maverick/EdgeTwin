import { Router } from 'express';
import authRoutes from './authRoutes.js';
import dashboardRoutes from './dashboardRoutes.js';
import machineRoutes from './machineRoutes.js';
import sensorRoutes from './sensorRoutes.js';
import predictionRoutes from './predictionRoutes.js';
import alertRoutes from './alertRoutes.js';
import maintenanceRoutes from './maintenanceRoutes.js';
import reportRoutes from './reportRoutes.js';
import copilotRoutes from './copilotRoutes.js';
import settingsRoutes from './settingsRoutes.js';
import notificationRoutes from './notificationRoutes.js';

const router = Router();

router.use('/auth', authRoutes);
router.use('/dashboard', dashboardRoutes);
router.use('/machines', machineRoutes);
router.use('/sensors', sensorRoutes);
router.use('/predict', predictionRoutes);
router.use('/predictions', predictionRoutes);
router.use('/alerts', alertRoutes);
router.use('/maintenance', maintenanceRoutes);
router.use('/report', reportRoutes);
router.use('/copilot', copilotRoutes);
router.use('/chat', copilotRoutes);
router.use('/settings', settingsRoutes);
router.use('/notifications', notificationRoutes);

export default router;
