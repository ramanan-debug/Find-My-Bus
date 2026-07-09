const prisma = require("../prisma/prismaClient");

// Create Trip + Generate Seats
const createTrip = async (req, res) => {
  try {
    const {
      busId,
      travelDate,
      departureTime,
      arrivalTime,
    } = req.body;

    // Check if bus exists
    const bus = await prisma.bus.findUnique({
      where: {
        id: Number(busId),
      },
    });

    if (!bus) {
      return res.status(404).json({
        message: "Bus not found",
      });
    }

    // Create Trip
    const trip = await prisma.trip.create({
      data: {
        busId: Number(busId),
        travelDate: new Date(travelDate),
        departureTime: new Date(departureTime),
        arrivalTime: new Date(arrivalTime),
      },
      include: {
        bus: true,
      },
    });

    // Generate Seats Automatically
    const seats = [];

    for (let i = 1; i <= bus.capacity; i++) {
      seats.push({
        seatNumber: `A${i}`,
        tripId: trip.id,
      });
    }

    await prisma.seat.createMany({
      data: seats,
    });

    res.status(201).json({
      message: "Trip created successfully",
      seatsGenerated: seats.length,
      trip,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Get All Trips
const getAllTrips = async (req, res) => {
  try {
    const trips = await prisma.trip.findMany({
      include: {
        bus: {
          include: {
            route: true,
          },
        },
        seats: true,
      },
      orderBy: {
        travelDate: "asc",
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
  createTrip,
  getAllTrips,
};
