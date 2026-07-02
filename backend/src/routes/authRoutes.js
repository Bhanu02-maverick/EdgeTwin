import { Router } from 'express';
import { login, loginValidation, profile, register, registerValidation } from '../controllers/authController.js';
import { protect } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validate.js';

const router = Router();
router.post('/register', registerValidation, validate, register);
router.post('/login', loginValidation, validate, login);
router.get('/profile', protect, profile);
export default router;
