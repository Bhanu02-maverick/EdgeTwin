import jwt from 'jsonwebtoken';
import { body } from 'express-validator';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const signToken = (user) => jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'dev-secret', { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });

export const registerValidation = [body('name').notEmpty(), body('email').isEmail(), body('password').isLength({ min: 6 })];
export const loginValidation = [body('email').isEmail(), body('password').notEmpty()];

export const register = asyncHandler(async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json({ token: signToken(user), user: { name: user.name, email: user.email, role: user.role } });
});

export const login = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user || !(await user.matchPassword(req.body.password))) {
    const error = new Error('Invalid credentials');
    error.statusCode = 401;
    throw error;
  }
  res.json({ token: signToken(user), user: { name: user.name, email: user.email, role: user.role } });
});

export const profile = asyncHandler(async (req, res) => {
  res.json(req.user);
});
