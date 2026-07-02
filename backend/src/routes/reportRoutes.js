import { Router } from 'express';
import { createReport, getReport } from '../controllers/reportController.js';

const router = Router();
router.post('/', createReport);
router.get('/:id', getReport);
export default router;
