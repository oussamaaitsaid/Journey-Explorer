const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");
const restaurantsRoutes = require("./routes/restaurants");
const favoritesRoutes = require("./routes/favorites");

const authMiddleware = require("./middleware/authMiddleware");

require("dotenv").config();

const pool = require("./db");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/restaurants", restaurantsRoutes);
app.use("/api/favorites", favoritesRoutes);

// Route protégée de test
app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "Access granted! You are authenticated.",
    user: req.user,
  });
});

// Route principale
app.get("/", (req, res) => {
  res.json({
    message: "Journey Explorer API is running!",
  });
});

// Test de connexion PostgreSQL
app.get("/db-test", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");

    res.json({
      message: "PostgreSQL connected successfully!",
      time: result.rows[0].now,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Database connection failed.",
    });
  }
});

// Démarrage du serveur
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
