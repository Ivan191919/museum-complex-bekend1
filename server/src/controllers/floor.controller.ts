import { Request, Response } from 'express';
import prisma from '../config/database.js';

export const getAllFloors = async (req: Request, res: Response) => {
  try {
    const floors = await prisma.floor.findMany({
      include: {
        halls: {
          include: {
            exhibitions: {
              include: {
                _count: { select: { exhibits: true } },
              },
            },
          },
        },
      },
      orderBy: { number: 'asc' },
    });

    res.json({
      success: true,
      data: floors,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching floors',
    });
  }
};

export const getFloorById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const floor = await prisma.floor.findUnique({
      where: { id: parseInt(id) },
      include: {
        halls: {
          include: {
            exhibitions: {
              include: {
                _count: { select: { exhibits: true } },
              },
            },
          },
        },
      },
    });

    if (!floor) {
      return res.status(404).json({
        success: false,
        message: 'Floor not found',
      });
    }

    res.json({
      success: true,
      data: floor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching floor',
    });
  }
};

export const createFloor = async (req: Request, res: Response) => {
  try {
    const { number, name, description } = req.body;

    const floor = await prisma.floor.create({
      data: { number, name, description },
    });

    res.status(201).json({
      success: true,
      data: floor,
    });
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(400).json({
        success: false,
        message: 'Floor number already exists',
      });
    }
    res.status(500).json({
      success: false,
      message: 'Error creating floor',
    });
  }
};

export const updateFloor = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { number, name, description } = req.body;

    const floor = await prisma.floor.update({
      where: { id: parseInt(id) },
      data: { number, name, description },
    });

    res.json({
      success: true,
      data: floor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating floor',
    });
  }
};

export const deleteFloor = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.floor.delete({
      where: { id: parseInt(id) },
    });

    res.json({
      success: true,
      message: 'Floor deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting floor',
    });
  }
};
