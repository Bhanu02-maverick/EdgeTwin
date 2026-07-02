import { Router } from 'express';
import { createSensorReading, getLiveSensors, getMachineSensors } from '../controllers/sensorController.js';

const router = Router();
router.post('/', createSensorReading);
router.get('/live', getLiveSensors);
router.get('/:machineId', getMachineSensors);
export default router;
