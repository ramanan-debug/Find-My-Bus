const express = require("express");

const router = express.Router();

const {
  createComplaint,
  getComplaints,
} = require("../controllers/complaintController");

router.post("/", authMiddleware, createComplaint);

router.get("/", authMiddleware, getComplaints);

module.exports = router;