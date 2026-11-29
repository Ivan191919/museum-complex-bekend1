import { Request, Response } from 'express';
import prisma from '../config/database.js';

export const getAllLoans = async (req: Request, res: Response) => {
  try {
    const { exhibitId } = req.query;

    const where = exhibitId ? { exhibitId: parseInt(exhibitId as string) } : {};

    const loans = await prisma.loan.findMany({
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
      data: loans,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching loans',
    });
  }
};

export const getLoanById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const loan = await prisma.loan.findUnique({
      where: { id: parseInt(id) },
      include: {
        exhibit: {
          include: { photos: true },
        },
      },
    });

    if (!loan) {
      return res.status(404).json({
        success: false,
        message: 'Loan record not found',
      });
    }

    res.json({
      success: true,
      data: loan,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching loan',
    });
  }
};

export const createLoan = async (req: Request, res: Response) => {
  try {
    const { exhibitId, museumName, contactPerson, endDate, notes } = req.body;

    const loan = await prisma.loan.create({
      data: {
        museumName,
        contactPerson,
        startDate: new Date(),
        endDate: endDate ? new Date(endDate) : null,
        notes,
        exhibitId: parseInt(exhibitId),
      },
    });

    // Update exhibit status
    await prisma.exhibit.update({
      where: { id: parseInt(exhibitId) },
      data: { status: 'ON_LOAN' },
    });

    res.status(201).json({
      success: true,
      data: loan,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating loan record',
    });
  }
};

export const updateLoan = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { museumName, contactPerson, endDate, notes } = req.body;

    const loan = await prisma.loan.update({
      where: { id: parseInt(id) },
      data: {
        museumName,
        contactPerson,
        endDate: endDate ? new Date(endDate) : undefined,
        notes,
      },
    });

    // If endDate is set, return exhibit to display
    if (endDate) {
      await prisma.exhibit.update({
        where: { id: loan.exhibitId },
        data: { status: 'ON_DISPLAY' },
      });
    }

    res.json({
      success: true,
      data: loan,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating loan record',
    });
  }
};

export const deleteLoan = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.loan.delete({
      where: { id: parseInt(id) },
    });

    res.json({
      success: true,
      message: 'Loan record deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting loan record',
    });
  }
};
