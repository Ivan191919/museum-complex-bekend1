import { Router } from 'express';
import {
  getAllExhibits,
  getExhibitById,
  createExhibit,
  updateExhibit,
  deleteExhibit,
  sendToRestoration,
  sendToStorage,
  sendOnLoan,
  returnToDisplay,
  getExhibitsByStatus,
  getStatistics,
} from '../controllers/exhibit.controller.js';
import { authenticate, adminOnly } from '../middleware/auth.js';

const router = Router();

// Public routes
router.get('/', getAllExhibits);
router.get('/status/:status', getExhibitsByStatus);
router.get('/statistics', getStatistics);
router.get('/:id', getExhibitById);

// Admin routes
router.post('/', authenticate, adminOnly, createExhibit);
router.put('/:id', authenticate, adminOnly, updateExhibit);
router.delete('/:id', authenticate, adminOnly, deleteExhibit);

// Status management routes (admin only)
router.post('/:id/restoration', authenticate, adminOnly, sendToRestoration);
router.post('/:id/storage', authenticate, adminOnly, sendToStorage);
router.post('/:id/loan', authenticate, adminOnly, sendOnLoan);
router.post('/:id/return', authenticate, adminOnly, returnToDisplay);

export default router;
