const express = require("express");

const router = express.Router();

const {
  createBus,
  getAllBuses,
} = require("../controllers/busController");

router.post("/", createBus);
router.get("/", getAllBuses);

module.exports = router;