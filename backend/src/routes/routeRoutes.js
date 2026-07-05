const express = require("express");

const router = express.Router();

const { createRoute } = require("../controllers/routeController");

router.post("/", createRoute);

module.exports = router;