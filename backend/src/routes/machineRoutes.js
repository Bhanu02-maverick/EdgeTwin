import { Router } from 'express';
import { createMachine, deleteMachine, getMachine, listMachines, updateMachine } from '../controllers/machineController.js';

const router = Router();
router.get('/', listMachines);
router.get('/:id', getMachine);
router.post('/', createMachine);
router.put('/:id', updateMachine);
router.delete('/:id', deleteMachine);
export default router;
