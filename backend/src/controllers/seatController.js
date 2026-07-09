const prisma = require("../prisma/prismaClient");

// Get all seats for a trip
const getSeatsByTrip = async (req, res) => {
  try {
    const { tripId } = req.params;

    const seats = await prisma.seat.findMany({
      where: {
        tripId: Number(tripId),
      },
      orderBy: {
        seatNumber: "asc",
      },
    });

    res.status(200).json({
      count: seats.length,
      seats,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  getSeatsByTrip,
};