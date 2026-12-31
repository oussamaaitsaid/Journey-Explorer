
const hotelImages = {
  // CASABLANCA
  "Windsor": require("../assets/hotels/windsor.jpg"),
  "Four Seasons Hotel Casablanca": require("../assets/hotels/four-seasons-casablanca.jpg"),
  "Kenzi Tower Hotel": require("../assets/hotels/kenzi-tower.jpg"),
  "Hyatt Regency Casablanca": require("../assets/hotels/hyatt-regency-casablanca.jpg"),
  "Barceló Anfa Casablanca": require("../assets/hotels/barcelo-anfa.jpg"),

  // MARRAKECH
  "La Mamounia": require("../assets/hotels/la-mamounia.jpg"),
  "Sofitel Marrakech Palais Impérial & Spa": require("../assets/hotels/sofitel-marrakech.jpg"),
  "Mövenpick Hotel Mansour Eddahbi": require("../assets/hotels/movenpick-marrakech.jpg"),
  "Four Seasons Resort Marrakech": require("../assets/hotels/four-seasons-marrakech.jpg"),
  "Royal Mansour Marrakech": require("../assets/hotels/royal-mansour.jpg"),

  // RABAT
  "Sofitel Rabat Jardin des Roses": require("../assets/hotels/sofitel-rabat.jpg"),
  "Four Seasons Hotel Rabat at Kasr Al Bahr": require("../assets/hotels/four-seasons-rabat.jpg"),
  "Le Diwan Hotel Rabat - MGallery": require("../assets/hotels/le-diwan-rabat.jpg"),
  "ibis Rabat Agdal": require("../assets/hotels/ibis-rabat.jpg"),
  "Rabat Marriott Hotel": require("../assets/hotels/rabat-marriott.jpg"),

  // AGADIR
  "Sofitel Agadir Thalassa Sea & Spa": require("../assets/hotels/sofitel-agadir-thalassa.jpg"),
  "Iberostar Waves Founty Beach": require("../assets/hotels/iberostar-agadir.jpg"),
  "Hotel Riu Palace Tikida Agadir": require("../assets/hotels/riu-palace-agadir.jpg"),
  "Amadil Ocean Club": require("../assets/hotels/amadil-ocean-club.jpg"),
  "Sofitel Agadir Royal Bay Resort": require("../assets/hotels/sofitel-agadir-royal-bay.jpg"),
};

export default function getHotelImage(hotel) {
  return hotelImages[hotel.name] || require("../assets/hotels/kenzi-tower.jpg");
}
