import express from 'express';
import { register, login } from '../controllers/authController.js';

const router = express.Router();

// POST /api/auth/register - create new user
router.post('/register', register);

// POST /api/auth/login - login existing user
router.post('/login', login);

export default router;


