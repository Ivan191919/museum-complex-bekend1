import { Router } from 'express';
import {
  getAllFloors,
  getFloorById,
  createFloor,
  updateFloor,
  deleteFloor,
} from '../controllers/floor.controller.js';
import { authenticate, adminOnly } from '../middleware/auth.js';

const router = Router();

// Public routes
router.get('/', getAllFloors);
router.get('/:id', getFloorById);

// Admin routes
router.post('/', authenticate, adminOnly, createFloor);
router.put('/:id', authenticate, adminOnly, updateFloor);
router.delete('/:id', authenticate, adminOnly, deleteFloor);

export default router;
