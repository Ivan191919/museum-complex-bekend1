import { Request, Response } from 'express';
import prisma from '../config/database.js';

export const getAllExhibitions = async (req: Request, res: Response) => {
  try {
    const { hallId } = req.query;
    
    const where = hallId ? { hallId: parseInt(hallId as string) } : {};

    const exhibitions = await prisma.exhibition.findMany({
      where,
      include: {
        hall: {
          include: { floor: true },
        },
        _count: { select: { exhibits: true } },
      },
    });

    res.json({
      success: true,
      data: exhibitions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching exhibitions',
    });
  }
};

export const getExhibitionById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const exhibition = await prisma.exhibition.findUnique({
      where: { id: parseInt(id) },
      include: {
        hall: {
          include: { floor: true },
        },
        exhibits: {
          include: {
            photos: true,
          },
        },
      },
    });

    if (!exhibition) {
      return res.status(404).json({
        success: false,
        message: 'Exhibition not found',
      });
    }

    res.json({
      success: true,
      data: exhibition,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching exhibition',
    });
  }
};

export const createExhibition = async (req: Request, res: Response) => {
  try {
    const { name, description, hallId, startDate, endDate } = req.body;

    const exhibition = await prisma.exhibition.create({
      data: {
        name,
        description,
        hallId: parseInt(hallId),
        startDate: startDate ? new Date(startDate) : null,
        endDate: endDate ? new Date(endDate) : null,
      },
    });

    res.status(201).json({
      success: true,
      data: exhibition,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating exhibition',
    });
  }
};

export const updateExhibition = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, description, hallId, startDate, endDate } = req.body;

    const exhibition = await prisma.exhibition.update({
      where: { id: parseInt(id) },
      data: {
        name,
        description,
        hallId: hallId ? parseInt(hallId) : undefined,
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate ? new Date(endDate) : undefined,
      },
    });

    res.json({
      success: true,
      data: exhibition,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating exhibition',
    });
  }
};

export const deleteExhibition = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.exhibition.delete({
      where: { id: parseInt(id) },
    });

    res.json({
      success: true,
      message: 'Exhibition deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting exhibition',
    });
  }
};
