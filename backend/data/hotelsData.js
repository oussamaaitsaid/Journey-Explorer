
const hotelsData = [
  // ==================== CASABLANCA ====================
  {
    name: "Windsor",
    city: "Casablanca",
    address: "93, Rue Wad El Makhazine, Boulevard Anfa, Casablanca",
    stars: 2,
    image: "windsor.jpg",
    description:
      "Hôtel situé dans le centre de Casablanca, à proximité du boulevard d'Anfa. Il propose un cadre de séjour urbain avec jardin et terrasse.",
    price: 450,
    rating: null,
    amenities: ["Wi-Fi", "Jardin", "Terrasse"],
  },
  {
    name: "Four Seasons Hotel Casablanca",
    city: "Casablanca",
    address: "Anfa Place Living Resort, Boulevard de la Corniche, Casablanca",
    stars: 5,
    image: "four-seasons.jpg",
    description:
      "Hôtel de luxe en bord de mer, offrant une vue sur l'océan Atlantique. Il dispose de restaurants, d'espaces de détente et d'un spa.",
    price: 3500,
    rating: null,
    amenities: ["Piscine", "Spa", "Restaurants", "Vue sur l'océan"],
  },
  {
    name: "Kenzi Tower Hotel",
    city: "Casablanca",
    address: "Twin Center, Boulevard Zerktouni, Casablanca",
    stars: 5,
    image: null,
    description:
      "Hôtel situé dans les Twin Center, au cœur du quartier des affaires de Casablanca. Il offre un hébergement haut de gamme avec vue panoramique sur la ville.",
    price: 1400,
    rating: null,
    amenities: [],
  },
  {
    name: "Hyatt Regency Casablanca",
    city: "Casablanca",
    address: "Place des Nations Unies, 20000 Casablanca",
    stars: 5,
    image: null,
    description:
      "Hôtel de luxe situé dans le centre historique de Casablanca, à proximité de la médina. Il propose plusieurs espaces de restauration et des installations de bien-être.",
    price: 1800,
    rating: null,
    amenities: [
      "Piscine extérieure",
      "Spa",
      "Hammam",
      "Salle de sport",
      "Restaurants",
    ],
  },
  {
    name: "Barceló Anfa Casablanca",
    city: "Casablanca",
    address: "44 Boulevard d'Anfa, Casablanca",
    stars: 5,
    image: null,
    description:
      "Hôtel contemporain situé sur le boulevard d'Anfa. Il constitue un point de départ pratique pour découvrir le centre de Casablanca.",
    price: 1100,
    rating: null,
    amenities: [],
  },

  // ==================== MARRAKECH ====================
  {
    name: "La Mamounia",
    city: "Marrakech",
    address: "Avenue Bab Jdid, 40040 Marrakech",
    stars: 5,
    image: null,
    description:
      "Palace emblématique de Marrakech, connu pour son architecture marocaine, ses jardins et ses espaces de restauration.",
    price: 5000,
    rating: null,
    amenities: ["Jardins", "Restaurants", "Spa", "Piscine"],
  },
  {
    name: "Sofitel Marrakech Palais Impérial & Spa",
    city: "Marrakech",
    address: "Rue Harroun Errachid, Quartier Hivernage, Marrakech",
    stars: 5,
    image: null,
    description:
      "Hôtel de luxe situé dans le quartier Hivernage. Il associe une décoration inspirée du Maroc à des installations modernes.",
    price: 2200,
    rating: null,
    amenities: ["Piscine", "Spa", "Restaurants", "Jardins"],
  },
  {
    name: "Mövenpick Hotel Mansour Eddahbi",
    city: "Marrakech",
    address: "Avenue Mohammed VI, Hivernage, Marrakech",
    stars: 5,
    image: null,
    description:
      "Hôtel situé dans le quartier Hivernage, à proximité du Palais des Congrès. Il propose des chambres modernes, des jardins et des espaces de détente.",
    price: 1700,
    rating: null,
    amenities: [
      "Piscines",
      "Spa",
      "Jardins",
      "Restaurants",
      "Club enfants",
    ],
  },
  {
    name: "Four Seasons Resort Marrakech",
    city: "Marrakech",
    address: "1 Boulevard de la Menara, Marrakech",
    stars: 5,
    image: null,
    description:
      "Complexe hôtelier de luxe situé près de la médina et du quartier Hivernage. Il est entouré de jardins et propose plusieurs espaces de loisirs.",
    price: 4500,
    rating: null,
    amenities: ["Piscines", "Spa", "Restaurants", "Jardins"],
  },
  {
    name: "Royal Mansour Marrakech",
    city: "Marrakech",
    address: "Rue Abou Abbas El Sebti, Marrakech",
    stars: 5,
    image: null,
    description:
      "Établissement de prestige au cœur de Marrakech, proposant une expérience inspirée de l'architecture traditionnelle marocaine.",
    price: 8500,
    rating: null,
    amenities: ["Spa", "Restaurants", "Jardins", "Piscine"],
  },

  // ==================== RABAT ====================
  {
    name: "Sofitel Rabat Jardin des Roses",
    city: "Rabat",
    address: "Avenue Imam Malek, Impasse Souissi, Rabat",
    stars: 5,
    image: null,
    description:
      "Hôtel de luxe situé dans le quartier Souissi, à proximité du Palais Royal. Il est connu pour ses jardins, son spa et ses espaces de restauration.",
    price: 1900,
    rating: null,
    amenities: ["Piscine", "Spa", "Restaurants", "Jardins"],
  },
  {
    name: "Four Seasons Hotel Rabat at Kasr Al Bahr",
    city: "Rabat",
    address: "Avenue Brahim Roudani, Rabat",
    stars: 5,
    image: null,
    description:
      "Hôtel de prestige installé dans une ancienne résidence historique face à l'océan Atlantique. Il propose des espaces de restauration et de bien-être.",
    price: 3500,
    rating: null,
    amenities: ["Spa", "Piscine", "Jardins", "Restaurants"],
  },
  {
    name: "Le Diwan Hotel Rabat - MGallery",
    city: "Rabat",
    address: "Place de l'Unité Africaine, Rabat",
    stars: 4,
    image: null,
    description:
      "Hôtel situé dans le centre de Rabat, offrant un accès pratique aux principaux quartiers et sites de la capitale.",
    price: 850,
    rating: null,
    amenities: [],
  },
  {
    name: "ibis Rabat Agdal",
    city: "Rabat",
    address: "Avenue Haj Ahmed Cherkaoui, Agdal, Rabat",
    stars: 3,
    image: null,
    description:
      "Hôtel situé dans le quartier Agdal de Rabat. Il propose un hébergement fonctionnel adapté aux séjours touristiques et professionnels.",
    price: 600,
    rating: null,
    amenities: ["Wi-Fi", "Restaurant", "Réception"],
  },
  {
    name: "Rabat Marriott Hotel",
    city: "Rabat",
    address: "Avenue Inaouin, Rabat",
    stars: 5,
    image: null,
    description:
      "Hôtel haut de gamme de la capitale marocaine, proposant un hébergement moderne destiné aux voyageurs d'affaires et de loisirs.",
    price: 1800,
    rating: null,
    amenities: [],
  },

  // ==================== AGADIR ====================
  {
    name: "Sofitel Agadir Thalassa Sea & Spa",
    city: "Agadir",
    address: "Baie des Palmiers, Cité Founty, Agadir",
    stars: 5,
    image: null,
    description:
      "Établissement situé en bord de mer à Agadir, proposant un séjour axé sur la détente et le bien-être.",
    price: 2300,
    rating: null,
    amenities: ["Spa", "Piscine", "Accès à la plage", "Restaurants"],
  },
  {
    name: "Iberostar Waves Founty Beach",
    city: "Agadir",
    address: "Cité Founty, Agadir",
    stars: 4,
    image: null,
    description:
      "Hôtel situé en bord de mer dans la zone touristique de Founty. Il propose un séjour orienté vers les vacances et les loisirs.",
    price: 1500,
    rating: null,
    amenities: [
      "Piscines",
      "Accès à la plage",
      "Restaurants",
      "Activités de loisirs",
    ],
  },
  {
    name: "Hotel Riu Palace Tikida Agadir",
    city: "Agadir",
    address: "Chemin des Dunes, Agadir",
    stars: 5,
    image: null,
    description:
      "Complexe hôtelier situé près de la plage d'Agadir. Il propose des installations de loisirs et un hébergement de type resort.",
    price: 2000,
    rating: null,
    amenities: [
      "Piscines",
      "Spa",
      "Restaurants",
      "Accès à la plage",
    ],
  },
  {
    name: "Amadil Ocean Club",
    city: "Agadir",
    address: "Chemin des Dunes, Agadir",
    stars: 4,
    image: null,
    description:
      "Hôtel situé sur le front de mer d'Agadir, à proximité de la promenade et de la plage. Il est adapté aux séjours de détente.",
    price: 1100,
    rating: null,
    amenities: ["Piscine", "Accès à la plage", "Restaurants"],
  },
  {
    name: "Sofitel Agadir Royal Bay Resort",
    city: "Agadir",
    address: "BP 226, Cité Founty, Baie des Palmiers, Agadir",
    stars: 5,
    image: null,
    description:
      "Resort de luxe à l'architecture inspirée des riads marocains, situé dans la zone balnéaire de Founty. Il dispose de jardins et d'espaces de détente.",
    price: 2500,
    rating: null,
    amenities: [
      "Jardins",
      "Piscine",
      "Restaurants",
      "Accès à la plage",
    ],
  },
];

module.exports = hotelsData;
