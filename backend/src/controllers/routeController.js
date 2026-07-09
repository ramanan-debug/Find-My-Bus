const prisma = require("../prisma/prismaClient");

// Create Route
const createRoute = async (req, res) => {
  try {
    const { source, destination, distance } = req.body;

    const existingRoute = await prisma.route.findFirst({
      where: {
        source,
        destination,
      },
    });

    if (existingRoute) {
      return res.status(400).json({
        message: "Route already exists",
      });
    }

    const route = await prisma.route.create({
      data: {
        source,
        destination,
        distance: Number(distance),
      },
    });

    res.status(201).json({
      message: "Route created successfully",
      route,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Get All Routes
const getAllRoutes = async (req, res) => {
  try {
    const routes = await prisma.route.findMany({
      orderBy: {
        id: "asc",
      },
    });

    res.status(200).json({
      count: routes.length,
      routes,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  createRoute,
  getAllRoutes,
};