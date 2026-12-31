
require("dotenv").config();

const pool = require("./db");
const hotelsData = require("./data/hotelsData");

async function seedHotels() {
  try {
    for (const hotel of hotelsData) {
      const id = hotel.name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");

      await pool.query(
        `INSERT INTO hotels (
          id, name, city, address, description,
          price, stars, image, amenities, rating
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        ON CONFLICT (id) DO UPDATE SET
          name = EXCLUDED.name,
          city = EXCLUDED.city,
          address = EXCLUDED.address,
          description = EXCLUDED.description,
          price = EXCLUDED.price,
          stars = EXCLUDED.stars,
          image = EXCLUDED.image,
          amenities = EXCLUDED.amenities,
          rating = EXCLUDED.rating`,
        [
          id,
          hotel.name,
          hotel.city,
          hotel.address,
          hotel.description,
          hotel.price,
          hotel.stars,
          hotel.image,
          JSON.stringify(hotel.amenities || []),
          hotel.rating,
        ]
      );
    }

    console.log(`${hotelsData.length} hotels imported successfully.`);
  } catch (error) {
    console.error("Hotels import error:", error.message);
  } finally {
    await pool.end();
  }
}

seedHotels();
