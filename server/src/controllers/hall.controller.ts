import { Request, Response } from 'express';
import prisma from '../config/database.js';

export const getAllHalls = async (req: Request, res: Response) => {
  try {
    const { floorId } = req.query;
    
    const where = floorId ? { floorId: parseInt(floorId as string) } : {};

    const halls = await prisma.hall.findMany({
      where,
      include: {
        floor: true,
        exhibitions: {
          include: {
            _count: { select: { exhibits: true } },
          },
        },
      },
    });

    res.json({
      success: true,
      data: halls,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching halls',
    });
  }
};

export const getHallById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const hall = await prisma.hall.findUnique({
      where: { id: parseInt(id) },
      include: {
        floor: true,
        exhibitions: {
          include: {
            exhibits: {
              include: {
                photos: true,
              },
            },
          },
        },
      },
    });

    if (!hall) {
      return res.status(404).json({
        success: false,
        message: 'Hall not found',
      });
    }

    res.json({
      success: true,
      data: hall,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching hall',
    });
  }
};

export const createHall = async (req: Request, res: Response) => {
  try {
    const { name, description, floorId } = req.body;

    const hall = await prisma.hall.create({
      data: { name, description, floorId: parseInt(floorId) },
    });

    res.status(201).json({
      success: true,
      data: hall,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating hall',
    });
  }
};

export const updateHall = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, description, floorId } = req.body;

    const hall = await prisma.hall.update({
      where: { id: parseInt(id) },
      data: { name, description, floorId: floorId ? parseInt(floorId) : undefined },
    });

    res.json({
      success: true,
      data: hall,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating hall',
    });
  }
};

export const deleteHall = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.hall.delete({
      where: { id: parseInt(id) },
    });

    res.json({
      success: true,
      message: 'Hall deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting hall',
    });
  }
};
