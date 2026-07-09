const express = require("express");

const router = express.Router();

const bookingController = require("../controllers/bookingController");
const authMiddleware = require("../middleware/authMiddleware");

// Create a new booking
router.post("/", authMiddleware, bookingController.createBooking);

// Get all bookings of a specific user
router.get("/:userId", authMiddleware, bookingController.getUserBookings);

// Cancel a booking
router.put("/:id/cancel", authMiddleware, bookingController.cancelBooking);

module.exports = router;