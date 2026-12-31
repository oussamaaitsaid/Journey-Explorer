--
-- PostgreSQL database dump
--

\restrict fRI7EyyHbg3Ce4vExDvgvzhJRMscNge9apKxpfS48Fa8MOhaXz7JEhRINxJV2g2

-- Dumped from database version 17.10
-- Dumped by pg_dump version 17.10

-- Started on 2026-12-31 19:31:32

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 4790 (class 0 OID 21904)
-- Dependencies: 219
-- Data for Name: hotels; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.hotels (id, name, city, address, description, price, stars, image, latitude, longitude, phone, website, amenities, rating) FROM stdin;
windsor	Windsor	Casablanca	93, Rue Wad El Makhazine, Boulevard Anfa, Casablanca	Hôtel situé dans le centre de Casablanca, à proximité du boulevard d'Anfa. Il propose un cadre de séjour urbain avec jardin et terrasse.	450.00	2	windsor.jpg	\N	\N	\N	\N	["Wi-Fi", "Jardin", "Terrasse"]	\N
four-seasons-hotel-casablanca	Four Seasons Hotel Casablanca	Casablanca	Anfa Place Living Resort, Boulevard de la Corniche, Casablanca	Hôtel de luxe en bord de mer, offrant une vue sur l'océan Atlantique. Il dispose de restaurants, d'espaces de détente et d'un spa.	3500.00	5	four-seasons.jpg	\N	\N	\N	\N	["Piscine", "Spa", "Restaurants", "Vue sur l'océan"]	\N
kenzi-tower-hotel	Kenzi Tower Hotel	Casablanca	Twin Center, Boulevard Zerktouni, Casablanca	Hôtel situé dans les Twin Center, au cœur du quartier des affaires de Casablanca. Il offre un hébergement haut de gamme avec vue panoramique sur la ville.	1400.00	5	\N	\N	\N	\N	\N	[]	\N
hyatt-regency-casablanca	Hyatt Regency Casablanca	Casablanca	Place des Nations Unies, 20000 Casablanca	Hôtel de luxe situé dans le centre historique de Casablanca, à proximité de la médina. Il propose plusieurs espaces de restauration et des installations de bien-être.	1800.00	5	\N	\N	\N	\N	\N	["Piscine extérieure", "Spa", "Hammam", "Salle de sport", "Restaurants"]	\N
barcelo-anfa-casablanca	Barceló Anfa Casablanca	Casablanca	44 Boulevard d'Anfa, Casablanca	Hôtel contemporain situé sur le boulevard d'Anfa. Il constitue un point de départ pratique pour découvrir le centre de Casablanca.	1100.00	5	\N	\N	\N	\N	\N	[]	\N
la-mamounia	La Mamounia	Marrakech	Avenue Bab Jdid, 40040 Marrakech	Palace emblématique de Marrakech, connu pour son architecture marocaine, ses jardins et ses espaces de restauration.	5000.00	5	\N	\N	\N	\N	\N	["Jardins", "Restaurants", "Spa", "Piscine"]	\N
sofitel-marrakech-palais-imperial-spa	Sofitel Marrakech Palais Impérial & Spa	Marrakech	Rue Harroun Errachid, Quartier Hivernage, Marrakech	Hôtel de luxe situé dans le quartier Hivernage. Il associe une décoration inspirée du Maroc à des installations modernes.	2200.00	5	\N	\N	\N	\N	\N	["Piscine", "Spa", "Restaurants", "Jardins"]	\N
movenpick-hotel-mansour-eddahbi	Mövenpick Hotel Mansour Eddahbi	Marrakech	Avenue Mohammed VI, Hivernage, Marrakech	Hôtel situé dans le quartier Hivernage, à proximité du Palais des Congrès. Il propose des chambres modernes, des jardins et des espaces de détente.	1700.00	5	\N	\N	\N	\N	\N	["Piscines", "Spa", "Jardins", "Restaurants", "Club enfants"]	\N
four-seasons-resort-marrakech	Four Seasons Resort Marrakech	Marrakech	1 Boulevard de la Menara, Marrakech	Complexe hôtelier de luxe situé près de la médina et du quartier Hivernage. Il est entouré de jardins et propose plusieurs espaces de loisirs.	4500.00	5	\N	\N	\N	\N	\N	["Piscines", "Spa", "Restaurants", "Jardins"]	\N
royal-mansour-marrakech	Royal Mansour Marrakech	Marrakech	Rue Abou Abbas El Sebti, Marrakech	Établissement de prestige au cœur de Marrakech, proposant une expérience inspirée de l'architecture traditionnelle marocaine.	8500.00	5	\N	\N	\N	\N	\N	["Spa", "Restaurants", "Jardins", "Piscine"]	\N
sofitel-rabat-jardin-des-roses	Sofitel Rabat Jardin des Roses	Rabat	Avenue Imam Malek, Impasse Souissi, Rabat	Hôtel de luxe situé dans le quartier Souissi, à proximité du Palais Royal. Il est connu pour ses jardins, son spa et ses espaces de restauration.	1900.00	5	\N	\N	\N	\N	\N	["Piscine", "Spa", "Restaurants", "Jardins"]	\N
four-seasons-hotel-rabat-at-kasr-al-bahr	Four Seasons Hotel Rabat at Kasr Al Bahr	Rabat	Avenue Brahim Roudani, Rabat	Hôtel de prestige installé dans une ancienne résidence historique face à l'océan Atlantique. Il propose des espaces de restauration et de bien-être.	3500.00	5	\N	\N	\N	\N	\N	["Spa", "Piscine", "Jardins", "Restaurants"]	\N
le-diwan-hotel-rabat-mgallery	Le Diwan Hotel Rabat - MGallery	Rabat	Place de l'Unité Africaine, Rabat	Hôtel situé dans le centre de Rabat, offrant un accès pratique aux principaux quartiers et sites de la capitale.	850.00	4	\N	\N	\N	\N	\N	[]	\N
ibis-rabat-agdal	ibis Rabat Agdal	Rabat	Avenue Haj Ahmed Cherkaoui, Agdal, Rabat	Hôtel situé dans le quartier Agdal de Rabat. Il propose un hébergement fonctionnel adapté aux séjours touristiques et professionnels.	600.00	3	\N	\N	\N	\N	\N	["Wi-Fi", "Restaurant", "Réception"]	\N
rabat-marriott-hotel	Rabat Marriott Hotel	Rabat	Avenue Inaouin, Rabat	Hôtel haut de gamme de la capitale marocaine, proposant un hébergement moderne destiné aux voyageurs d'affaires et de loisirs.	1800.00	5	\N	\N	\N	\N	\N	[]	\N
sofitel-agadir-thalassa-sea-spa	Sofitel Agadir Thalassa Sea & Spa	Agadir	Baie des Palmiers, Cité Founty, Agadir	Établissement situé en bord de mer à Agadir, proposant un séjour axé sur la détente et le bien-être.	2300.00	5	\N	\N	\N	\N	\N	["Spa", "Piscine", "Accès à la plage", "Restaurants"]	\N
iberostar-waves-founty-beach	Iberostar Waves Founty Beach	Agadir	Cité Founty, Agadir	Hôtel situé en bord de mer dans la zone touristique de Founty. Il propose un séjour orienté vers les vacances et les loisirs.	1500.00	4	\N	\N	\N	\N	\N	["Piscines", "Accès à la plage", "Restaurants", "Activités de loisirs"]	\N
hotel-riu-palace-tikida-agadir	Hotel Riu Palace Tikida Agadir	Agadir	Chemin des Dunes, Agadir	Complexe hôtelier situé près de la plage d'Agadir. Il propose des installations de loisirs et un hébergement de type resort.	2000.00	5	\N	\N	\N	\N	\N	["Piscines", "Spa", "Restaurants", "Accès à la plage"]	\N
amadil-ocean-club	Amadil Ocean Club	Agadir	Chemin des Dunes, Agadir	Hôtel situé sur le front de mer d'Agadir, à proximité de la promenade et de la plage. Il est adapté aux séjours de détente.	1100.00	4	\N	\N	\N	\N	\N	["Piscine", "Accès à la plage", "Restaurants"]	\N
sofitel-agadir-royal-bay-resort	Sofitel Agadir Royal Bay Resort	Agadir	BP 226, Cité Founty, Baie des Palmiers, Agadir	Resort de luxe à l'architecture inspirée des riads marocains, situé dans la zone balnéaire de Founty. Il dispose de jardins et d'espaces de détente.	2500.00	5	\N	\N	\N	\N	\N	["Jardins", "Piscine", "Restaurants", "Accès à la plage"]	\N
\.


-- Completed on 2026-12-31 19:31:32

--
-- PostgreSQL database dump complete
--

\unrestrict fRI7EyyHbg3Ce4vExDvgvzhJRMscNge9apKxpfS48Fa8MOhaXz7JEhRINxJV2g2

