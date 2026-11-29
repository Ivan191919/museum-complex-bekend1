import { Router } from 'express';
import {
  getAllExhibitions,
  getExhibitionById,
  createExhibition,
  updateExhibition,
  deleteExhibition,
} from '../controllers/exhibition.controller.js';
import { authenticate, adminOnly } from '../middleware/auth.js';

const router = Router();

// Public routes
router.get('/', getAllExhibitions);
router.get('/:id', getExhibitionById);

// Admin routes
router.post('/', authenticate, adminOnly, createExhibition);
router.put('/:id', authenticate, adminOnly, updateExhibition);
router.delete('/:id', authenticate, adminOnly, deleteExhibition);

export default router;
