
const express = require("express");
const pool = require("../db");

const router = express.Router();

const cities = ["Casablanca", "Marrakech", "Rabat", "Agadir"];

// GET /api/hotels
router.get("/", async (req, res) => {
  try {
    const city = req.query.city || "Casablanca";

    if (!cities.includes(city)) {
      return res.status(400).json({
        message: "City not supported.",
        availableCities: cities,
      });
    }

    const result = await pool.query(
      `SELECT * FROM hotels
       WHERE city = $1
       ORDER BY name ASC`,
      [city]
    );

    return res.json({
      city,
      count: result.rows.length,
      hotels: result.rows,
    });
  } catch (error) {
    console.error("Hotels API error:", error.message);

    return res.status(500).json({
      message: "Unable to retrieve hotels.",
    });
  }
});

module.exports = router;
