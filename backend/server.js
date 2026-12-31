
const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const hotelsRoutes = require("./routes/hotels");
const authMiddleware = require("./middleware/authMiddleware");
require("dotenv").config();

const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/hotels", hotelsRoutes);
app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "Access granted! You are authenticated.",
    user: req.user,
  });
});

app.get("/", (req, res) => {
  res.json({ message: "Journey Explorer API is running!" });
});

app.get("/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({
      message: "PostgreSQL connected successfully!",
      time: result.rows[0].now,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Database connection failed." });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
