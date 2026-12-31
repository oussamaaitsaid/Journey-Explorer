
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  ActivityIndicator,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import colors from "../utils/colors";
import api from "../services/api";
import getHotelImage from "../utils/hotelImages";

export default function HotelsScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState("All");
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const [showFilters, setShowFilters] = useState(false);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [minStars, setMinStars] = useState(0);
  const [appliedMaxPrice, setAppliedMaxPrice] = useState(10000);
  const [appliedMinStars, setAppliedMinStars] = useState(0);

  const cities = [
    "All",
    "Casablanca",
    "Marrakech",
    "Rabat",
    "Agadir",
  ];

  const priceOptions = [
    500, 1000, 1500, 2000, 3000, 5000, 10000,
  ];

  useEffect(() => {
    fetchHotels();
  }, [selectedCity]);

  const fetchHotels = async () => {
    try {
      setLoading(true);
      setError(false);

      if (selectedCity === "All") {
        const cityNames = [
          "Casablanca",
          "Marrakech",
          "Rabat",
          "Agadir",
        ];

        const responses = await Promise.all(
          cityNames.map((city) =>
            api.get("/api/hotels", { params: { city } })
          )
        );

        const allHotels = responses.flatMap(
          (response) => response.data.hotels || []
        );

        setHotels(allHotels);
      } else {
        const response = await api.get("/api/hotels", {
          params: { city: selectedCity },
        });

        setHotels(response.data.hotels || []);
      }
    } catch (err) {
      console.error(
        "Hotels loading error:",
        err.response?.data || err.message
      );

      setHotels([]);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // Filtrage des hôtels
  const filteredHotels = hotels.filter((hotel) => {
    // Recherche par nom
    const hotelName = String(hotel.name || "")
      .toLowerCase()
      .trim();

    const searchValue = search.toLowerCase().trim();

    const matchesSearch = hotelName.includes(searchValue);

    // Conversion sécurisée du prix
    const price =
      hotel.price !== null &&
      hotel.price !== undefined &&
      hotel.price !== ""
        ? Number(hotel.price)
        : null;

    // Conversion sécurisée des étoiles
    const stars =
      hotel.stars !== null &&
      hotel.stars !== undefined &&
      hotel.stars !== ""
        ? Number(hotel.stars)
        : null;

    // Prix maximum
    const matchesPrice =
      appliedMaxPrice === 10000 ||
      (
        price !== null &&
        Number.isFinite(price) &&
        price <= appliedMaxPrice
      );

    // Nombre minimum d'étoiles
    const matchesStars =
      appliedMinStars === 0 ||
      (
        stars !== null &&
        Number.isFinite(stars) &&
        stars >= appliedMinStars
      );

    return matchesSearch && matchesPrice && matchesStars;
  });

  // Application des filtres
  const applyFilters = () => {
    setAppliedMaxPrice(maxPrice);
    setAppliedMinStars(minStars);
    setShowFilters(false);
  };

  // Réinitialisation des filtres
  const resetFilters = () => {
    setMaxPrice(10000);
    setMinStars(0);
    setAppliedMaxPrice(10000);
    setAppliedMinStars(0);
    setShowFilters(false);
  };

  const activeFilters =
    appliedMaxPrice < 10000 || appliedMinStars > 0;

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>DISCOVER MOROCCO</Text>
          <Text style={styles.title}>Find your stay.</Text>
          <Text style={styles.subtitle}>
            Find the perfect place for your next journey.
          </Text>
        </View>

        <TouchableOpacity style={styles.locationButton}>
          <Ionicons
            name="location-outline"
            size={21}
            color={colors.primary}
          />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons
          name="search-outline"
          size={21}
          color="#858B85"
        />

        <TextInput
          style={styles.searchInput}
          placeholder="Search hotels..."
          placeholderTextColor="#858B85"
          value={search}
          onChangeText={setSearch}
        />

        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <Ionicons
              name="close-circle"
              size={19}
              color="#858B85"
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Filter Button */}
      <View style={styles.filterButtonContainer}>
        <TouchableOpacity
          style={[
            styles.filterButton,
            activeFilters && styles.activeFilterButton,
          ]}
          onPress={() => setShowFilters(!showFilters)}
        >
          <Ionicons
            name="options-outline"
            size={19}
            color={activeFilters ? colors.white : colors.primary}
          />

          <Text
            style={[
              styles.filterButtonText,
              activeFilters && styles.activeFilterButtonText,
            ]}
          >
            Filters {activeFilters ? "(Active)" : ""}
          </Text>

          <Ionicons
            name={showFilters ? "chevron-up" : "chevron-down"}
            size={17}
            color={activeFilters ? colors.white : colors.primary}
          />
        </TouchableOpacity>
      </View>

      {/* Filter Panel */}
      {showFilters && (
        <View style={styles.filterPanel}>
          <View style={styles.filterTitleRow}>
            <Text style={styles.filterTitle}>Price range</Text>

            <Text style={styles.filterValue}>
              Up to {maxPrice.toLocaleString("en-US")} DH
            </Text>
          </View>

          <View style={styles.optionsContainer}>
            {priceOptions.map((price) => (
              <TouchableOpacity
                key={price}
                style={[
                  styles.optionButton,
                  maxPrice === price && styles.selectedOption,
                ]}
                onPress={() => setMaxPrice(price)}
              >
                <Text
                  style={[
                    styles.optionText,
                    maxPrice === price && styles.selectedOptionText,
                  ]}
                >
                  {price.toLocaleString("en-US")} DH
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.filterDivider} />

          <Text style={styles.filterTitle}>
            Minimum stars
          </Text>

          <View style={styles.starsContainer}>
            {[0, 2, 3, 4, 5].map((stars) => (
              <TouchableOpacity
                key={stars}
                style={[
                  styles.starButton,
                  minStars === stars && styles.selectedOption,
                ]}
                onPress={() => setMinStars(stars)}
              >
                {stars === 0 ? (
                  <Text
                    style={[
                      styles.optionText,
                      minStars === 0 && styles.selectedOptionText,
                    ]}
                  >
                    All
                  </Text>
                ) : (
                  <>
                    <Text
                      style={[
                        styles.optionText,
                        minStars === stars && styles.selectedOptionText,
                      ]}
                    >
                      {stars}
                    </Text>

                    <Ionicons
                      name="star"
                      size={13}
                      color={
                        minStars === stars ? colors.white : "#D6B77A"
                      }
                    />
                  </>
                )}
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.filterActions}>
            <TouchableOpacity
              style={styles.resetButton}
              onPress={resetFilters}
            >
              <Text style={styles.resetButtonText}>
                Reset
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.applyButton}
              onPress={applyFilters}
            >
              <Text style={styles.applyButtonText}>
                Apply filters
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* Cities */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          Explore by city
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.citiesContainer}
      >
        {cities.map((city) => {
          const active = selectedCity === city;

          return (
            <TouchableOpacity
              key={city}
              style={[
                styles.cityButton,
                active && styles.activeCityButton,
              ]}
              onPress={() => setSelectedCity(city)}
            >
              <Text
                style={[
                  styles.cityText,
                  active && styles.activeCityText,
                ]}
              >
                {city}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Hotels */}
      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>
            Popular hotels
          </Text>

          <Text style={styles.sectionSubtitle}>
            {loading
              ? "Loading hotels..."
              : `${filteredHotels.length} hotels found`}
          </Text>
        </View>
      </View>

      <View style={styles.hotelsContainer}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator
              size="large"
              color={colors.primary}
            />

            <Text style={styles.loadingText}>
              Discovering hotels...
            </Text>
          </View>
        ) : error ? (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="cloud-offline-outline"
              size={40}
              color={colors.primary}
            />

            <Text style={styles.emptyTitle}>
              Unable to load hotels
            </Text>

            <Text style={styles.emptyText}>
              Check your connection and try again.
            </Text>

            <TouchableOpacity
              style={styles.retryButton}
              onPress={fetchHotels}
            >
              <Text style={styles.retryButtonText}>
                Try again
              </Text>
            </TouchableOpacity>
          </View>
        ) : filteredHotels.length > 0 ? (
          filteredHotels.map((hotel) => (
            <TouchableOpacity
              key={hotel.id}
              style={styles.hotelCard}
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate("HotelDetails", { hotel })
              }
            >
              <Image
                source={getHotelImage(hotel)}
                style={styles.hotelImage}
                resizeMode="cover"
              />

              <View style={styles.hotelInfo}>
                <Text style={styles.hotelCity}>
                  {hotel.city}
                </Text>

                <Text
                  style={styles.hotelName}
                  numberOfLines={2}
                >
                  {hotel.name}
                </Text>

                <Text
                  style={styles.hotelAddress}
                  numberOfLines={2}
                >
                  {hotel.address || "Address unavailable"}
                </Text>

                <Text style={styles.hotelAvailability}>
                  Hotel
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={20}
                color={colors.secondary}
              />
            </TouchableOpacity>
          ))
        ) : (
          <View style={styles.emptyContainer}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="search-outline"
                size={35}
                color={colors.primary}
              />
            </View>

            <Text style={styles.emptyTitle}>
              No hotels found
            </Text>

            <Text style={styles.emptyText}>
              Try changing your search or filters.
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  header: {
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 25,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  eyebrow: {
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: "700",
    color: colors.secondary,
    marginBottom: 9,
  },

  title: {
    fontSize: 29,
    fontWeight: "800",
    color: colors.primary,
  },

  subtitle: {
    fontSize: 13,
    color: colors.text,
    marginTop: 8,
  },

  locationButton: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: colors.white,
    justifyContent: "center",
    alignItems: "center",
  },

  searchContainer: {
    marginHorizontal: 22,
    height: 54,
    borderRadius: 16,
    backgroundColor: colors.white,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 15,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    color: colors.text,
  },

  filterButtonContainer: {
    marginHorizontal: 22,
    marginBottom: 25,
  },

  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    alignSelf: "flex-start",
    paddingHorizontal: 17,
    paddingVertical: 12,
    borderRadius: 13,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#E8E4DC",
  },

  activeFilterButton: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  filterButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },

  activeFilterButtonText: {
    color: colors.white,
  },

  filterPanel: {
    marginHorizontal: 22,
    marginBottom: 25,
    padding: 18,
    backgroundColor: colors.white,
    borderRadius: 18,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
  },

  filterTitleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  filterTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: 13,
  },

  filterValue: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.secondary,
  },

  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 9,
  },

  optionButton: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 11,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: "#E8E4DC",
  },

  selectedOption: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  optionText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.text,
  },

  selectedOptionText: {
    color: colors.white,
  },

  filterDivider: {
    height: 1,
    backgroundColor: "#EEEAE3",
    marginVertical: 20,
  },

  starsContainer: {
    flexDirection: "row",
    gap: 9,
  },

  starButton: {
    minWidth: 43,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 11,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: "#E8E4DC",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  filterActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 22,
  },

  resetButton: {
    flex: 1,
    paddingVertical: 13,
    borderRadius: 12,
    backgroundColor: colors.background,
    alignItems: "center",
  },

  resetButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },

  applyButton: {
    flex: 2,
    paddingVertical: 13,
    borderRadius: 12,
    backgroundColor: colors.primary,
    alignItems: "center",
  },

  applyButtonText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.white,
  },

  sectionHeader: {
    marginHorizontal: 22,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "700",
    color: colors.primary,
  },

  sectionSubtitle: {
    fontSize: 12,
    color: colors.text,
    marginTop: 5,
  },

  citiesContainer: {
    paddingHorizontal: 22,
    paddingBottom: 30,
    gap: 10,
  },

  cityButton: {
    paddingHorizontal: 19,
    paddingVertical: 11,
    borderRadius: 22,
    backgroundColor: colors.white,
  },

  activeCityButton: {
    backgroundColor: colors.primary,
  },

  cityText: {
    fontSize: 13,
    color: colors.text,
    fontWeight: "500",
  },

  activeCityText: {
    color: colors.white,
    fontWeight: "700",
  },

  hotelsContainer: {
    paddingHorizontal: 22,
    paddingBottom: 35,
    gap: 14,
  },

  hotelCard: {
    backgroundColor: colors.white,
    borderRadius: 18,
    padding: 14,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 5,
  },

  hotelImage: {
    width: 82,
    height: 88,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#F0EDE7",
    backgroundColor: colors.background,
  },

  hotelInfo: {
    flex: 1,
    justifyContent: "center",
    paddingVertical: 2,
  },

  hotelCity: {
    fontSize: 12,
    color: colors.secondary,
    fontWeight: "700",
    marginBottom: 5,
  },

  hotelName: {
    fontSize: 15,
    color: colors.primary,
    fontWeight: "700",
    marginBottom: 6,
  },

  hotelAddress: {
    fontSize: 11,
    color: colors.text,
    lineHeight: 16,
    marginBottom: 6,
  },

  hotelAvailability: {
    fontSize: 11,
    color: colors.secondary,
    fontWeight: "700",
  },

  loadingContainer: {
    padding: 40,
    alignItems: "center",
  },

  loadingText: {
    marginTop: 12,
    fontSize: 13,
    color: colors.text,
  },

  emptyContainer: {
    marginTop: 15,
    marginBottom: 35,
    padding: 30,
    backgroundColor: colors.white,
    borderRadius: 22,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 5,
  },

  emptyIcon: {
    width: 75,
    height: 75,
    borderRadius: 25,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.primary,
    textAlign: "center",
    marginTop: 12,
  },

  emptyText: {
    fontSize: 13,
    color: colors.text,
    textAlign: "center",
    lineHeight: 20,
    marginTop: 9,
  },

  retryButton: {
    marginTop: 18,
    backgroundColor: colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 11,
    borderRadius: 12,
  },

  retryButtonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "700",
  },
});
