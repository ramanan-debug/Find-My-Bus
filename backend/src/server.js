const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const app = express();
const routeRoutes = require("./routes/routeRoutes");

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/api/auth", authRoutes);
app.use("/api/routes", routeRoutes);

// Test Route
app.get("/", (req, res) => {
  res.json({
    message: "🚍 Find My Bus API Running Successfully!"
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});