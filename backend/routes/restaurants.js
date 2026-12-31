
const express = require("express");
const router = express.Router();
const pool = require("../db");

// GET /api/restaurants
// Récupérer les restaurants avec recherche et filtre par ville
router.get("/", async (req, res) => {
  try {
    const { city, search } = req.query;

    let query = `
      SELECT id, name, city, description, image_url
      FROM restaurants
      WHERE 1 = 1
    `;

    const values = [];

    if (city && city !== "All") {
      values.push(city);
      query += ` AND city = $${values.length}`;
    }

    if (search) {
      values.push(`%${search}%`);
      query += ` AND (name ILIKE $${values.length}
                  OR description ILIKE $${values.length})`;
    }

    query += " ORDER BY city, name";

    const result = await pool.query(query, values);

    res.status(200).json({
      count: result.rows.length,
      restaurants: result.rows,
    });
  } catch (error) {
    console.error("Restaurants error:", error);
    res.status(500).json({
      message: "Failed to retrieve restaurants.",
    });
  }
});

module.exports = router;
