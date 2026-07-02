import { Router } from 'express';
import { createMaintenance, deleteMaintenance, listMaintenance, updateMaintenance } from '../controllers/maintenanceController.js';

const router = Router();
router.get('/', listMaintenance);
router.post('/', createMaintenance);
router.patch('/:id', updateMaintenance);
router.delete('/:id', deleteMaintenance);
export default router;
