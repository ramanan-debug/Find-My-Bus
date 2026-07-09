const prisma = require("../prisma/prismaClient");
const generatePNR = require("../utils/generatePNR");

const createBooking = async (userId, tripId, seatId) => {
  return await prisma.$transaction(async (tx) => {
    const seat = await tx.seat.findUnique({
      where: {
        id: Number(seatId),
      },
    });

    if (!seat) {
      throw new Error("Seat not found");
    }

    if (seat.isBooked) {
      throw new Error("Seat already booked");
    }

    const booking = await tx.booking.create({
      data: {
        pnr: generatePNR(),
        userId: Number(userId),
        tripId: Number(tripId),
        seatId: Number(seatId),
      },
    });

    await tx.seat.update({
      where: {
        id: Number(seatId),
      },
      data: {
        isBooked: true,
      },
    });

    return booking;
  });
};

module.exports = {
  createBooking,
};