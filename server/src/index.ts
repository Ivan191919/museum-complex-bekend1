import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

import authRoutes from './routes/auth.routes.js';
import floorRoutes from './routes/floor.routes.js';
import hallRoutes from './routes/hall.routes.js';
import exhibitionRoutes from './routes/exhibition.routes.js';
import exhibitRoutes from './routes/exhibit.routes.js';
import photoRoutes from './routes/photo.routes.js';
import restorationRoutes from './routes/restoration.routes.js';
import loanRoutes from './routes/loan.routes.js';
import { errorHandler } from './middleware/errorHandler.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files for uploads
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/floors', floorRoutes);
app.use('/api/halls', hallRoutes);
app.use('/api/exhibitions', exhibitionRoutes);
app.use('/api/exhibits', exhibitRoutes);
app.use('/api/photos', photoRoutes);
app.use('/api/restorations', restorationRoutes);
app.use('/api/loans', loanRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Museum Complex API is running' });
});

// Error handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🏛️  Museum Complex API server running on port ${PORT}`);
});

export default app;
