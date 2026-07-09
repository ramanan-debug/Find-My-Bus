const express = require("express");

const router = express.Router();

const { getSeatsByTrip } = require("../controllers/seatController");

router.get("/:tripId", getSeatsByTrip);

module.exports = router;