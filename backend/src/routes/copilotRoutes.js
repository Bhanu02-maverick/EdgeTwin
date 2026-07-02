import { Router } from 'express';
import { askCopilot } from '../controllers/copilotController.js';

const router = Router();
router.post('/', askCopilot);
export default router;
