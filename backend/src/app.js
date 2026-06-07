const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const healthRoutes = require("./routes/health.routes");
const notFound = require("./middleware/notFound.middleware");
const errorHandler = require("./middleware/error.middleware");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Root route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Personal Learning Library backend is running",
  });
});

// Health route
app.use("/api/health", healthRoutes);

// 404 middleware
app.use(notFound);

// Global error middleware
app.use(errorHandler);

module.exports = app;