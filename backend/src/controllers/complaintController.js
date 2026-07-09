const prisma = require("../prisma/prismaClient");

// Create Complaint
const createComplaint = async (req, res) => {
  try {
    const { bookingId, description } = req.body;

    const booking = await prisma.booking.findUnique({
      where: {
        id: Number(bookingId),
      },
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    const complaint = await prisma.complaint.create({
      data: {
        bookingId: Number(bookingId),
        description,
      },
    });

    res.status(201).json({
      message: "Complaint submitted successfully",
      complaint,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Get All Complaints
const getComplaints = async (req, res) => {
  try {
    const complaints = await prisma.complaint.findMany({
      include: {
        booking: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json({
      count: complaints.length,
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
  createComplaint,
  getComplaints,
};