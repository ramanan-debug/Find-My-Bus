const prisma = require("../prisma/prismaClient");

const searchTrips = async (req, res) => {
  try {
    const { source, destination } = req.query;

    const trips = await prisma.trip.findMany({
      where: {
        bus: {
          route: {
            source: {
              equals: source,
              mode: "insensitive",
            },
            destination: {
              equals: destination,
              mode: "insensitive",
            },
          },
        },
      },
      include: {
        bus: {
          include: {
            route: true,
          },
        },
      },
    });

    res.status(200).json({
      count: trips.length,
      trips,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  searchTrips,
};