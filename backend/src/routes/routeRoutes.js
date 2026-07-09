const express = require("express");

const router = express.Router();

const {
  createRoute,
  getAllRoutes,
} = require("../controllers/routeController");

router.post("/", createRoute);
router.get("/", getAllRoutes);

module.exports = router;