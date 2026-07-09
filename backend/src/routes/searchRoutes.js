const express = require("express");
const router = express.Router();

const { searchTrips } = require("../controllers/searchController");

router.get("/", searchTrips);

module.exports = router;