import { Router } from 'express';
import { createPrediction, getMachinePredictions, listPredictions } from '../controllers/predictionController.js';

const router = Router();
router.post('/', createPrediction);
router.get('/', listPredictions);
router.get('/:machineId', getMachinePredictions);
export default router;
