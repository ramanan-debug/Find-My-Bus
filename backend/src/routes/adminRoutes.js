const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.get(
  "/dashboard",
  authMiddleware,
  adminMiddleware,
  getDashboardStats
);

const {
  getDashboardStats,
} = require("../controllers/adminController");

router.get("/dashboard", getDashboardStats);

module.exports = router;