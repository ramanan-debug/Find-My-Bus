const express = require("express");

const router = express.Router();

const {
  createTrip,
  getAllTrips,
} = require("../controllers/tripController");

router.post("/", createTrip);
router.get("/", getAllTrips);

module.exports = router;