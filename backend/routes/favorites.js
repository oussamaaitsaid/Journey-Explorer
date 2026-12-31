
const express = require("express");
const router = express.Router();

const pool = require("../db");
const authMiddleware = require("../middleware/authMiddleware");

// GET : récupérer les favoris de l'utilisateur connecté
router.get("/", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT
          r.id,
          r.name,
          r.city,
          r.description,
          r.image_url
       FROM favorites f
       JOIN restaurants r ON r.id = f.restaurant_id
       WHERE f.user_id = $1
       ORDER BY f.created_at DESC`,
      [userId]
    );

    res.status(200).json({
      count: result.rows.length,
      favorites: result.rows,
    });
  } catch (error) {
    console.error("Get favorites error:", error);
    res.status(500).json({
      message: "Failed to retrieve favorites.",
    });
  }
});

// POST : ajouter un restaurant aux favoris
router.post("/:restaurantId", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const restaurantId = Number(req.params.restaurantId);

    if (!Number.isInteger(restaurantId) || restaurantId <= 0) {
      return res.status(400).json({
        message: "Invalid restaurant ID.",
      });
    }

    const result = await pool.query(
      `INSERT INTO favorites (user_id, restaurant_id)
       VALUES ($1, $2)
       ON CONFLICT (user_id, restaurant_id) DO NOTHING
       RETURNING user_id, restaurant_id`,
      [userId, restaurantId]
    );

    if (result.rowCount === 0) {
      return res.status(200).json({
        message: "Restaurant already in favorites.",
      });
    }

    res.status(201).json({
      message: "Restaurant added to favorites.",
      favorite: result.rows[0],
    });
  } catch (error) {
    if (error.code === "23503") {
      return res.status(404).json({
        message: "Restaurant not found.",
      });
    }

    console.error("Add favorite error:", error);
    res.status(500).json({
      message: "Failed to add favorite.",
    });
  }
});

// DELETE : retirer un restaurant des favoris
router.delete("/:restaurantId", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    const restaurantId = Number(req.params.restaurantId);

    if (!Number.isInteger(restaurantId) || restaurantId <= 0) {
      return res.status(400).json({
        message: "Invalid restaurant ID.",
      });
    }

    const result = await pool.query(
      `DELETE FROM favorites
       WHERE user_id = $1 AND restaurant_id = $2
       RETURNING restaurant_id`,
      [userId, restaurantId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        message: "Favorite not found.",
      });
    }

    res.status(200).json({
      message: "Restaurant removed from favorites.",
    });
  } catch (error) {
    console.error("Remove favorite error:", error);
    res.status(500).json({
      message: "Failed to remove favorite.",
    });
  }
});

module.exports = router;
