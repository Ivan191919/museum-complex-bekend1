import { Router } from 'express';
import {
  getAllRestorations,
  getRestorationById,
  createRestoration,
  updateRestoration,
  deleteRestoration,
} from '../controllers/restoration.controller.js';
import { authenticate, adminOnly } from '../middleware/auth.js';

const router = Router();

// All routes require admin
router.get('/', authenticate, adminOnly, getAllRestorations);
router.get('/:id', authenticate, adminOnly, getRestorationById);
router.post('/', authenticate, adminOnly, createRestoration);
router.put('/:id', authenticate, adminOnly, updateRestoration);
router.delete('/:id', authenticate, adminOnly, deleteRestoration);

export default router;
