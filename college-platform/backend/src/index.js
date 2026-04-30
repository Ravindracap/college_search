require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { createTables } = require("./db");

const collegesRouter = require("./routes/colleges");
const compareRouter = require("./routes/compare");
const predictRouter = require("./routes/predict");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "College Platform API is running" });
});

// Routes
app.use("/api/colleges", collegesRouter);
app.use("/api/compare", compareRouter);
app.use("/api/predict", predictRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

// Start server — create tables first
const start = async () => {
  try {
    await createTables();
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📚 API endpoints:`);
      console.log(`   GET  /api/colleges         — list + search + filter`);
      console.log(`   GET  /api/colleges/filters  — dropdown options`);
      console.log(`   GET  /api/colleges/:id      — college detail`);
      console.log(`   GET  /api/compare?ids=1,2,3 — compare colleges`);
      console.log(`   POST /api/predict           — rank predictor`);
      console.log(`   GET  /api/predict/exams     — available exams`);
    });
  } catch (err) {
    console.error("❌ Failed to start:", err.message);
    process.exit(1);
  }
};

start();