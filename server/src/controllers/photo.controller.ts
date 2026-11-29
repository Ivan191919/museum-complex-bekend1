import { Request, Response } from 'express';
import prisma from '../config/database.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const getPhotosByExhibit = async (req: Request, res: Response) => {
  try {
    const { exhibitId } = req.params;

    const photos = await prisma.photo.findMany({
      where: { exhibitId: parseInt(exhibitId) },
      orderBy: { createdAt: 'asc' },
    });

    res.json({
      success: true,
      data: photos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching photos',
    });
  }
};

export const uploadPhoto = async (req: Request, res: Response) => {
  try {
    const { exhibitId } = req.params;
    const { caption } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded',
      });
    }

    const photo = await prisma.photo.create({
      data: {
        url: `/uploads/${req.file.filename}`,
        caption,
        exhibitId: parseInt(exhibitId),
      },
    });

    res.status(201).json({
      success: true,
      data: photo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error uploading photo',
    });
  }
};

export const uploadMultiplePhotos = async (req: Request, res: Response) => {
  try {
    const { exhibitId } = req.params;
    const files = req.files as Express.Multer.File[];

    if (!files || files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No files uploaded',
      });
    }

    const photos = await Promise.all(
      files.map((file) =>
        prisma.photo.create({
          data: {
            url: `/uploads/${file.filename}`,
            exhibitId: parseInt(exhibitId),
          },
        })
      )
    );

    res.status(201).json({
      success: true,
      data: photos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error uploading photos',
    });
  }
};

export const updatePhoto = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { caption } = req.body;

    const photo = await prisma.photo.update({
      where: { id: parseInt(id) },
      data: { caption },
    });

    res.json({
      success: true,
      data: photo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating photo',
    });
  }
};

export const deletePhoto = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const photo = await prisma.photo.findUnique({
      where: { id: parseInt(id) },
    });

    if (!photo) {
      return res.status(404).json({
        success: false,
        message: 'Photo not found',
      });
    }

    // Delete file from disk
    const filePath = path.join(__dirname, '..', '..', photo.url);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await prisma.photo.delete({
      where: { id: parseInt(id) },
    });

    res.json({
      success: true,
      message: 'Photo deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting photo',
    });
  }
};
