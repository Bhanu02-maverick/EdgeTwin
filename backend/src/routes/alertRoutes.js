import { Router } from 'express';
import { createAlert, deleteAlert, listAlerts, updateAlert } from '../controllers/alertController.js';

const router = Router();
router.get('/', listAlerts);
router.post('/', createAlert);
router.patch('/:id', updateAlert);
router.put('/:id/resolve', updateAlert);
router.delete('/:id', deleteAlert);
export default router;
