import { Request, Response } from 'express';
import prisma from '../config/database.js';

export const getAllRestorations = async (req: Request, res: Response) => {
  try {
    const { exhibitId } = req.query;

    const where = exhibitId ? { exhibitId: parseInt(exhibitId as string) } : {};

    const restorations = await prisma.restoration.findMany({
      where,
      include: {
        exhibit: {
          include: { photos: true },
        },
      },
      orderBy: { startDate: 'desc' },
    });

    res.json({
      success: true,
      data: restorations,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching restorations',
    });
  }
};

export const getRestorationById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const restoration = await prisma.restoration.findUnique({
      where: { id: parseInt(id) },
      include: {
        exhibit: {
          include: { photos: true },
        },
      },
    });

    if (!restoration) {
      return res.status(404).json({
        success: false,
        message: 'Restoration record not found',
      });
    }

    res.json({
      success: true,
      data: restoration,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching restoration',
    });
  }
};

export const createRestoration = async (req: Request, res: Response) => {
  try {
    const { exhibitId, reason, cost, notes, startDate } = req.body;

    const restoration = await prisma.restoration.create({
      data: {
        reason,
        startDate: startDate ? new Date(startDate) : new Date(),
        cost: cost ? parseFloat(cost) : null,
        notes,
        exhibitId: parseInt(exhibitId),
      },
    });

    // Update exhibit status
    await prisma.exhibit.update({
      where: { id: parseInt(exhibitId) },
      data: { status: 'RESTORATION' },
    });

    res.status(201).json({
      success: true,
      data: restoration,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating restoration record',
    });
  }
};

export const updateRestoration = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { reason, cost, notes, endDate } = req.body;

    const restoration = await prisma.restoration.update({
      where: { id: parseInt(id) },
      data: {
        reason,
        cost: cost ? parseFloat(cost) : undefined,
        notes,
        endDate: endDate ? new Date(endDate) : undefined,
      },
    });

    // If endDate is set, return exhibit to display
    if (endDate) {
      await prisma.exhibit.update({
        where: { id: restoration.exhibitId },
        data: { status: 'ON_DISPLAY' },
      });
    }

    res.json({
      success: true,
      data: restoration,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating restoration record',
    });
  }
};

export const deleteRestoration = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.restoration.delete({
      where: { id: parseInt(id) },
    });

    res.json({
      success: true,
      message: 'Restoration record deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting restoration record',
    });
  }
};
