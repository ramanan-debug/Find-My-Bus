const prisma = require("../prisma/prismaClient");
const bookingService = require("../services/bookingService");

// Create Booking
const createBooking = async (req, res) => {
  try {
    const { userId, tripId, seatId } = req.body;

    if (!userId || !tripId || !seatId) {
      return res.status(400).json({
        message: "userId, tripId and seatId are required",
      });
    }

    const booking = await bookingService.createBooking(
      Number(userId),
      Number(tripId),
      Number(seatId)
    );

    res.status(201).json({
      message: "Seat booked successfully",
      booking,
    });
  } catch (error) {
    console.error(error);

    res.status(400).json({
      message: error.message,
    });
  }
};

// Get User Bookings
const getUserBookings = async (req, res) => {
  try {
    const userId = Number(req.params.userId);

    const bookings = await prisma.booking.findMany({
      where: {
        userId,
      },
      include: {
        seat: true,
        trip: {
          include: {
            bus: {
              include: {
                route: true,
              },
            },
          },
        },
      },
      orderBy: {
        bookingDate: "desc",
      },
    });

    res.status(200).json({
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
// Cancel Booking
const cancelBooking = async (req, res) => {
  try {
    const bookingId = Number(req.params.id);

    const booking = await prisma.booking.findUnique({
      where: {
        id: bookingId,
      },
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    await prisma.$transaction(async (tx) => {
      await tx.booking.update({
        where: {
          id: bookingId,
        },
        data: {
          status: "CANCELLED",
        },
      });

      await tx.seat.update({
        where: {
          id: booking.seatId,
        },
        data: {
          isBooked: false,
        },
      });
    });

    res.json({
      message: "Booking cancelled successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  createBooking,
  getUserBookings,
  cancelBooking,
};