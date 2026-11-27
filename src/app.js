// ---------- Imports ----------
require("dotenv").config();

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const rateLimit = require("express-rate-limit");

const authRoutes = require("./routes/auth.routes");
const { notFound, errorHandler } = require("./middlewares/error.middleware");

// ---------- App init ----------
const app = express();

// ---------- Security middlewares ----------
app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    credentials: true,
  })
);

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000, // 15 min
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

// ---------- Body parser ----------
app.use(express.json({ limit: "10kb" })); // limit se bade payloads block honge

// ---------- Routes ----------
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "FeastFlow API is running",
  });
});

app.use("/api/v1/auth", authRoutes);

// ---------- Error handling (hamesha last) ----------
app.use(notFound);
app.use(errorHandler);

module.exports = app;