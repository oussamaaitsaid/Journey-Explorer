const restaurantImages = {
  "la sqala": require("../assets/restaurants/la-sqala.jpg"),
  "al mounia": require("../assets/restaurants/al-mounia.jpg"),
  iloli: require("../assets/restaurants/iloli.jpg"),
  "le cabestan": require("../assets/restaurants/le-cabestan.jpg"),
  "ricks cafe": require("../assets/restaurants/ricks-cafe.jpg"),
  "dar naji": require("../assets/restaurants/dar-naji.jpg"),
  "dar al fawakih medina": require("../assets/restaurants/dar-al-fawakih-medina.jpg"),
  "dar al fawakih agdal": require("../assets/restaurants/dar-al-fawakih-agdal.jpg"),
  "kasr al assil": require("../assets/restaurants/kasr-al-assil.jpg"),
  "dar rbatia": require("../assets/restaurants/dar-rbatia.jpg"),
  nomad: require("../assets/restaurants/nomad.jpg"),
  "le bistro arabe": require("../assets/restaurants/le-bistro-arabe.jpg"),
  lmida: require("../assets/restaurants/lmida.jpg"),
  "cuisine de terroir": require("../assets/restaurants/cuisine-de-terroir.jpg"),
  "restaurant leopard": require("../assets/restaurants/restaurant-leopard.jpg"),
  "pure passion": require("../assets/restaurants/pure-passion.jpg"),
  "the blacksmith": require("../assets/restaurants/the-blacksmith.jpg"),
  "amsterdam luxury restaurant": require("../assets/restaurants/amsterdam-luxury.jpg"),
  "beldi fusion kitchen": require("../assets/restaurants/beldi-fusion.jpg"),
  "restaurant la pastilla": require("../assets/restaurants/restaurant-la-pastilla.jpg"),
};

const normalizeName = (name = "") =>
  name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, "")
    .replace(/-/g, " ")
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim();

export const getRestaurantImageSource = (restaurant) => {
  const name = normalizeName(restaurant.name);
  const localImage = restaurantImages[name];
  return localImage || (restaurant.image_url ? { uri: restaurant.image_url } : null);
};
