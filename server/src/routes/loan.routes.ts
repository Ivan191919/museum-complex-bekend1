import { Router } from 'express';
import {
  getAllLoans,
  getLoanById,
  createLoan,
  updateLoan,
  deleteLoan,
} from '../controllers/loan.controller.js';
import { authenticate, adminOnly } from '../middleware/auth.js';

const router = Router();

// All routes require admin
router.get('/', authenticate, adminOnly, getAllLoans);
router.get('/:id', authenticate, adminOnly, getLoanById);
router.post('/', authenticate, adminOnly, createLoan);
router.put('/:id', authenticate, adminOnly, updateLoan);
router.delete('/:id', authenticate, adminOnly, deleteLoan);

export default router;
