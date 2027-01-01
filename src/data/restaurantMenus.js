// Illustrative menus and prices. These are not official restaurant menus.
const menus = {
  "La Sqala": [
    ["Tajine de poulet au citron", 85], ["Couscous marocain", 90],
    ["Pastilla au poulet", 75], ["Salade marocaine", 40], ["Thé à la menthe", 20],
  ],
  "Dar Naji": [
    ["Tajine de viande", 90], ["Couscous royal", 110],
    ["Pastilla", 80], ["Thé marocain", 20],
  ],
  Nomad: [
    ["Tajine de légumes", 95], ["Salade Nomad", 75],
    ["Couscous végétarien", 100], ["Jus frais", 35],
  ],
  "Pure Passion": [
    ["Poisson grillé", 150], ["Plateau de fruits de mer", 220],
    ["Salade fraîche", 75], ["Dessert maison", 55],
  ],
  "Al-Mounia": [
    ["Pastilla au pigeon", 130], ["Tajine d'agneau aux pruneaux", 145],
    ["Couscous aux sept légumes", 110], ["Salade marocaine", 45],
  ],
  ILOLI: [
    ["Raviolis ricotta et épinards", 145], ["Risotto aux champignons", 155],
    ["Burrata et tomates", 110], ["Tiramisu", 65],
  ],
  "Le Cabestan": [
    ["Dorade grillée", 190], ["Pâtes aux fruits de mer", 175],
    ["Salade de crevettes", 95], ["Tarte au citron", 60],
  ],
  "Rick's Café": [
    ["Burger classique", 120], ["Poulet rôti", 150],
    ["Salade César", 85], ["Fondant au chocolat", 60],
  ],
  "Cuisine De Terroir": [
    ["Tajine de poulet fermier", 105], ["Couscous aux légumes", 95],
    ["Salade de saison", 45], ["Orange à la cannelle", 35],
  ],
  "L'Mida": [
    ["Tajine d'agneau", 125], ["Pastilla au poulet", 95],
    ["Salade de zaalouk", 55], ["Citronnade maison", 35],
  ],
  "Le Bistro Arabe": [
    ["Tajine de kefta aux œufs", 115], ["Couscous à l'agneau", 135],
    ["Assortiment de salades", 75], ["Pâtisseries marocaines", 50],
  ],
  "Restaurant Leopard": [
    ["Filet de bœuf", 195], ["Poulet aux épices", 130],
    ["Salade de légumes grillés", 75], ["Tiramisu", 65],
  ],
  "Dar Al Fawakih Agdal": [
    ["Tajine de kefta", 95], ["Couscous au poulet", 105],
    ["Briouates au fromage", 55], ["Thé à la menthe", 20],
  ],
  "Dar Al Fawakih Medina": [
    ["Tajine d'agneau aux légumes", 115], ["Pastilla au poulet", 90],
    ["Zaalouk", 40], ["Salade de fruits", 45],
  ],
  "Kasr Al Assil": [
    ["Tajine d'agneau aux pruneaux", 140], ["Couscous royal", 135],
    ["Pastilla", 100], ["Thé marocain", 25],
  ],
  "Dar Rbatia": [
    ["Tajine de poulet au citron", 105], ["Couscous aux légumes", 95],
    ["Salades marocaines", 60], ["Cornes de gazelle", 45],
  ],
  "Amsterdam Luxury Restaurant": [
    ["Saumon grillé", 175], ["Penne aux champignons", 130],
    ["Salade de burrata", 100], ["Cheesecake", 65],
  ],
  "Beldi Fusion Kitchen": [
    ["Tajine de poulet aux herbes", 115], ["Couscous végétarien", 100],
    ["Briouates de légumes", 60], ["Dessert aux amandes", 50],
  ],
  "Restaurant La Pastilla": [
    ["Pastilla au poulet", 95], ["Pastilla aux fruits de mer", 140],
    ["Tajine de légumes", 90], ["Thé à la menthe", 20],
  ],
  "The Blacksmith": [
    ["Burger au bœuf", 125], ["Steak grillé", 185],
    ["Pommes de terre rôties", 45], ["Brownie au chocolat", 55],
  ],
};

const normalizeName = (name = "") =>
  name.toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");

const menusByName = Object.fromEntries(
  Object.entries(menus).map(([name, items]) => [normalizeName(name), items])
);

export const getRestaurantMenu = (name) =>
  menusByName[normalizeName(name)] || [];
