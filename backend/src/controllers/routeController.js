const prisma = require("../prisma/prismaClient");

const createRoute = async (req, res) => {
  try {
    const { source, destination, distance } = req.body;

    const route = await prisma.route.create({
      data: {
        source,
        destination,
        distance,
      },
    });

    res.status(201).json({
      message: "Route Created Successfully",
      route,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  createRoute,
};