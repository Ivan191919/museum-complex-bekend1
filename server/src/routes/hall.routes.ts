import { Router } from 'express';
import {
  getAllHalls,
  getHallById,
  createHall,
  updateHall,
  deleteHall,
} from '../controllers/hall.controller.js';
import { authenticate, adminOnly } from '../middleware/auth.js';

const router = Router();

// Public routes
router.get('/', getAllHalls);
router.get('/:id', getHallById);

// Admin routes
router.post('/', authenticate, adminOnly, createHall);
router.put('/:id', authenticate, adminOnly, updateHall);
router.delete('/:id', authenticate, adminOnly, deleteHall);

export default router;
