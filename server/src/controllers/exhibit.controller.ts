import { Request, Response } from 'express';
import prisma from '../config/database.js';

export const getAllExhibits = async (req: Request, res: Response) => {
  try {
    const { exhibitionId, status, search } = req.query;

    const where: any = {};
    if (exhibitionId) where.exhibitionId = parseInt(exhibitionId as string);
    if (status) where.status = status;
    if (search) {
      where.OR = [
        { name: { contains: search as string } },
        { description: { contains: search as string } },
        { origin: { contains: search as string } },
      ];
    }

    const exhibits = await prisma.exhibit.findMany({
      where,
      include: {
        exhibition: {
          include: {
            hall: {
              include: { floor: true },
            },
          },
        },
        photos: true,
        restorations: {
          orderBy: { startDate: 'desc' },
          take: 1,
        },
        loans: {
          orderBy: { startDate: 'desc' },
          take: 1,
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      success: true,
      data: exhibits,
      total: exhibits.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching exhibits',
    });
  }
};

export const getExhibitById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const exhibit = await prisma.exhibit.findUnique({
      where: { id: parseInt(id) },
      include: {
        exhibition: {
          include: {
            hall: {
              include: { floor: true },
            },
          },
        },
        photos: {
          orderBy: { createdAt: 'asc' },
        },
        restorations: {
          orderBy: { startDate: 'desc' },
        },
        loans: {
          orderBy: { startDate: 'desc' },
        },
      },
    });

    if (!exhibit) {
      return res.status(404).json({
        success: false,
        message: 'Exhibit not found',
      });
    }

    res.json({
      success: true,
      data: exhibit,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching exhibit',
    });
  }
};

export const createExhibit = async (req: Request, res: Response) => {
  try {
    const { name, description, year, origin, material, dimensions, status, exhibitionId } = req.body;

    const exhibit = await prisma.exhibit.create({
      data: {
        name,
        description,
        year,
        origin,
        material,
        dimensions,
        status: status || 'ON_DISPLAY',
        exhibitionId: exhibitionId ? parseInt(exhibitionId) : null,
      },
    });

    res.status(201).json({
      success: true,
      data: exhibit,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating exhibit',
    });
  }
};

export const updateExhibit = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, description, year, origin, material, dimensions, status, exhibitionId } = req.body;

    const exhibit = await prisma.exhibit.update({
      where: { id: parseInt(id) },
      data: {
        name,
        description,
        year,
        origin,
        material,
        dimensions,
        status,
        exhibitionId: exhibitionId ? parseInt(exhibitionId) : null,
      },
    });

    res.json({
      success: true,
      data: exhibit,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating exhibit',
    });
  }
};

export const deleteExhibit = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await prisma.exhibit.delete({
      where: { id: parseInt(id) },
    });

    res.json({
      success: true,
      message: 'Exhibit deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting exhibit',
    });
  }
};

// Отправка на реставрацию
export const sendToRestoration = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { reason, cost, notes } = req.body;

    // Create restoration record
    const restoration = await prisma.restoration.create({
      data: {
        reason,
        startDate: new Date(),
        cost: cost ? parseFloat(cost) : null,
        notes,
        exhibitId: parseInt(id),
      },
    });

    // Update exhibit status
    const exhibit = await prisma.exhibit.update({
      where: { id: parseInt(id) },
      data: { status: 'RESTORATION' },
    });

    res.json({
      success: true,
      data: { exhibit, restoration },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error sending exhibit to restoration',
    });
  }
};

// Отправка в запасник
export const sendToStorage = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const exhibit = await prisma.exhibit.update({
      where: { id: parseInt(id) },
      data: { status: 'IN_STORAGE', exhibitionId: null },
    });

    res.json({
      success: true,
      data: exhibit,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error sending exhibit to storage',
    });
  }
};

// Отправка на выставку в другой музей
export const sendOnLoan = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { museumName, contactPerson, endDate, notes } = req.body;

    // Create loan record
    const loan = await prisma.loan.create({
      data: {
        museumName,
        contactPerson,
        startDate: new Date(),
        endDate: endDate ? new Date(endDate) : null,
        notes,
        exhibitId: parseInt(id),
      },
    });

    // Update exhibit status
    const exhibit = await prisma.exhibit.update({
      where: { id: parseInt(id) },
      data: { status: 'ON_LOAN' },
    });

    res.json({
      success: true,
      data: { exhibit, loan },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error sending exhibit on loan',
    });
  }
};

// Возврат на экспозицию
export const returnToDisplay = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { exhibitionId } = req.body;

    const exhibit = await prisma.exhibit.update({
      where: { id: parseInt(id) },
      data: {
        status: 'ON_DISPLAY',
        exhibitionId: exhibitionId ? parseInt(exhibitionId) : null,
      },
    });

    // Close active restorations
    await prisma.restoration.updateMany({
      where: { exhibitId: parseInt(id), endDate: null },
      data: { endDate: new Date() },
    });

    // Close active loans
    await prisma.loan.updateMany({
      where: { exhibitId: parseInt(id), endDate: null },
      data: { endDate: new Date() },
    });

    res.json({
      success: true,
      data: exhibit,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error returning exhibit to display',
    });
  }
};

// Получить экспонаты по статусу
export const getExhibitsByStatus = async (req: Request, res: Response) => {
  try {
    const { status } = req.params;

    const exhibits = await prisma.exhibit.findMany({
      where: { status: status as any },
      include: {
        exhibition: {
          include: {
            hall: {
              include: { floor: true },
            },
          },
        },
        photos: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      success: true,
      data: exhibits,
      total: exhibits.length,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching exhibits by status',
    });
  }
};

// Статистика
export const getStatistics = async (req: Request, res: Response) => {
  try {
    const totalExhibits = await prisma.exhibit.count();
    const onDisplay = await prisma.exhibit.count({ where: { status: 'ON_DISPLAY' } });
    const inStorage = await prisma.exhibit.count({ where: { status: 'IN_STORAGE' } });
    const inRestoration = await prisma.exhibit.count({ where: { status: 'RESTORATION' } });
    const onLoan = await prisma.exhibit.count({ where: { status: 'ON_LOAN' } });
    const totalFloors = await prisma.floor.count();
    const totalHalls = await prisma.hall.count();
    const totalExhibitions = await prisma.exhibition.count();

    res.json({
      success: true,
      data: {
        totalExhibits,
        onDisplay,
        inStorage,
        inRestoration,
        onLoan,
        totalFloors,
        totalHalls,
        totalExhibitions,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching statistics',
    });
  }
};
