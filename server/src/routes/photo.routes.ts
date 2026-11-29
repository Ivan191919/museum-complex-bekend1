import { Router } from 'express';
import {
  getPhotosByExhibit,
  uploadPhoto,
  uploadMultiplePhotos,
  updatePhoto,
  deletePhoto,
} from '../controllers/photo.controller.js';
import { authenticate, adminOnly } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';

const router = Router();

// Public routes
router.get('/exhibit/:exhibitId', getPhotosByExhibit);

// Admin routes
router.post('/exhibit/:exhibitId', authenticate, adminOnly, upload.single('photo'), uploadPhoto);
router.post('/exhibit/:exhibitId/multiple', authenticate, adminOnly, upload.array('photos', 10), uploadMultiplePhotos);
router.put('/:id', authenticate, adminOnly, updatePhoto);
router.delete('/:id', authenticate, adminOnly, deletePhoto);

export default router;
