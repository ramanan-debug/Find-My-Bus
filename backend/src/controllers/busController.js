const prisma = require("../prisma/prismaClient");

// Create Bus
const createBus = async (req, res) => {
  try {
    const { busNumber, busType, capacity, routeId } = req.body;

    // Check if bus already exists
    const existingBus = await prisma.bus.findUnique({
      where: {
        busNumber,
      },
    });

    if (existingBus) {
      return res.status(400).json({
        message: "Bus already exists",
      });
    }

    // Check if route exists
    const route = await prisma.route.findUnique({
      where: {
        id: Number(routeId),
      },
    });

    if (!route) {
      return res.status(404).json({
        message: "Route not found",
      });
    }

    const bus = await prisma.bus.create({
      data: {
        busNumber,
        busType,
        capacity: Number(capacity),
        routeId: Number(routeId),
      },
      include: {
        route: true,
      },
    });

    res.status(201).json({
      message: "Bus created successfully",
      bus,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Get All Buses
const getAllBuses = async (req, res) => {
  try {
    const buses = await prisma.bus.findMany({
      include: {
        route: true,
      },
    });

    res.status(200).json({
      count: buses.length,
      buses,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  createBus,
  getAllBuses,
};