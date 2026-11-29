import { Router } from 'express';
import { register, login, getProfile, getAllUsers } from '../controllers/auth.controller.js';
import { authenticate, adminOnly } from '../middleware/auth.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profile', authenticate, getProfile);
router.get('/users', authenticate, adminOnly, getAllUsers);

export default router;
