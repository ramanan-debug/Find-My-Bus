const prisma = require("../prisma/prismaClient");

const getDashboardStats = async (req, res) => {
  try {
    const [
      users,
      routes,
      buses,
      trips,
      bookings,
      complaints,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.route.count(),
      prisma.bus.count(),
      prisma.trip.count(),
      prisma.booking.count(),
      prisma.complaint.count(),
    ]);

    res.json({
      users,
      routes,
      buses,
      trips,
      bookings,
      complaints,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  getDashboardStats,
};