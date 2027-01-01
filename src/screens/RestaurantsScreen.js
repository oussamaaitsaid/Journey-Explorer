
import React, { useState, useEffect, useContext } from "react";

import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  Image,
  TextInput,
  ActivityIndicator,
  Alert,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import colors from "../utils/colors";
import api from "../services/api";
import { AuthContext } from "../context/AuthContext";
import { getRestaurantImageSource } from "../utils/restaurantImages";

export default function RestaurantsScreen() {
  const navigation = useNavigation();
  const { user, token } = useContext(AuthContext);

  const [selectedCity, setSelectedCity] = useState("All");
  const [search, setSearch] = useState("");
  const [showCities, setShowCities] = useState(false);

  const [restaurants, setRestaurants] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const cities = ["All", "Casablanca", "Rabat", "Marrakech", "Agadir"];

  useEffect(() => {
    fetchRestaurants();
  }, [selectedCity, search]);

  useEffect(() => {
    if (token) {
      fetchFavorites();
    } else {
      setFavoriteIds([]);
    }
  }, [token]);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/restaurants", {
        params: {
          city: selectedCity,
          search: search.trim(),
        },
      });

      setRestaurants(response.data.restaurants);
    } catch (err) {
      console.error("Restaurants loading error:", err);
      setError("Unable to load restaurants. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fetchFavorites = async () => {
    try {
      const response = await api.get("/api/favorites", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const ids = response.data.favorites.map(
        (restaurant) => restaurant.id
      );

      setFavoriteIds(ids);
    } catch (err) {
      console.error("Favorites loading error:", err);
    }
  };

  const toggleFavorite = async (restaurantId) => {
    if (!user || !token) {
      Alert.alert(
        "Login required",
        "Please log in to add restaurants to your favorites."
      );
      return;
    }

    const isFavorite = favoriteIds.includes(restaurantId);

    try {
      if (isFavorite) {
        await api.delete(`/api/favorites/${restaurantId}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setFavoriteIds((previous) =>
          previous.filter((id) => id !== restaurantId)
        );
      } else {
        await api.post(
          `/api/favorites/${restaurantId}`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setFavoriteIds((previous) =>
          previous.includes(restaurantId)
            ? previous
            : [...previous, restaurantId]
        );
      }
    } catch (err) {
      console.error("Toggle favorite error:", err);

      Alert.alert(
        "Error",
        "Unable to update your favorites. Please try again."
      );
    }
  };

  const openRestaurantDetails = (restaurant) => {
    navigation.navigate("RestaurantDetails", {
      restaurant,
    });
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.title}>Restaurants</Text>

        <Text style={styles.subtitle}>
          Discover the best restaurants in Morocco
        </Text>
      </View>

      <View style={styles.filterRow}>
        <Pressable
          style={styles.cityButton}
          onPress={() => setShowCities(!showCities)}
        >
          <Text style={styles.cityButtonText}>
            {selectedCity}
          </Text>

          <Ionicons
            name={showCities ? "chevron-up" : "chevron-down"}
            size={20}
            color={colors.gold}
          />
        </Pressable>

        <View style={styles.searchContainer}>
          <Ionicons
            name="search-outline"
            size={20}
            color={colors.secondary}
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Search restaurants..."
            placeholderTextColor={colors.text}
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      {showCities && (
        <View style={styles.dropdown}>
          {cities.map((city) => (
            <Pressable
              key={city}
              style={styles.dropdownItem}
              onPress={() => {
                setSelectedCity(city);
                setShowCities(false);
              }}
            >
              <Text
                style={[
                  styles.dropdownText,
                  selectedCity === city &&
                    styles.activeDropdownText,
                ]}
              >
                {city === "All" ? "All Cities" : city}
              </Text>

              {selectedCity === city && (
                <Ionicons
                  name="checkmark"
                  size={18}
                  color={colors.secondary}
                />
              )}
            </Pressable>
          ))}
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          {selectedCity === "All"
            ? "Restaurants in Morocco"
            : `Restaurants in ${selectedCity}`}
        </Text>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={colors.primary}
            style={styles.loader}
          />
        ) : error ? (
          <Text style={styles.message}>{error}</Text>
        ) : restaurants.length === 0 ? (
          <Text style={styles.message}>
            No restaurants found.
          </Text>
        ) : (
          restaurants.map((restaurant) => {
            const isFavorite = favoriteIds.includes(restaurant.id);
            const imageSource = getRestaurantImageSource(restaurant);

            return (
              <Pressable
                key={restaurant.id}
                style={styles.restaurantCard}
                onPress={() => openRestaurantDetails(restaurant)}
              >
                <View style={styles.imageContainer}>
                  {imageSource ? (
                    <Image
                      source={imageSource}
                      style={styles.restaurantImage}
                      resizeMode="cover"
                      onError={(event) => {
                        console.log(
                          "Image loading error:",
                          restaurant.name,
                          event.nativeEvent
                        );
                      }}
                    />
                  ) : (
                    <View style={styles.noImage}>
                      <Ionicons
                        name="restaurant-outline"
                        size={40}
                        color={colors.secondary}
                      />
                    </View>
                  )}

                  <Pressable
                    style={styles.favoriteButton}
                    onPress={(event) => {
                      event.stopPropagation();
                      toggleFavorite(restaurant.id);
                    }}
                  >
                    <Ionicons
                      name={
                        isFavorite ? "heart" : "heart-outline"
                      }
                      size={25}
                      color={
                        isFavorite ? "#C0392B" : colors.primary
                      }
                    />
                  </Pressable>
                </View>

                <View style={styles.restaurantInfo}>
                  <Text style={styles.restaurantName}>
                    {restaurant.name}
                  </Text>

                  <Text style={styles.restaurantCity}>
                    {restaurant.city}
                  </Text>

                  <Text style={styles.restaurantDescription}>
                    {restaurant.description}
                  </Text>

                  <View style={styles.detailsLink}>
                    <Text style={styles.detailsText}>
                      View details and menu
                    </Text>

                    <Ionicons
                      name="arrow-forward"
                      size={16}
                      color={colors.secondary}
                    />
                  </View>
                </View>
              </Pressable>
            );
          })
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
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: colors.primary,
  },

  subtitle: {
    fontSize: 14,
    color: colors.text,
    marginTop: 8,
  },

  filterRow: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginBottom: 20,
    gap: 10,
  },

  cityButton: {
    flex: 1,
    height: 52,
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  cityButtonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "600",
  },

  searchContainer: {
    flex: 1.5,
    height: 52,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: colors.gold,
    gap: 6,
  },

  searchInput: {
    flex: 1,
    fontSize: 12,
    color: colors.text,
    paddingVertical: 0,
  },

  dropdown: {
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: colors.gold,
  },

  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  dropdownText: {
    fontSize: 14,
    color: colors.text,
  },

  activeDropdownText: {
    color: colors.secondary,
    fontWeight: "bold",
  },

  section: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 16,
  },

  loader: {
    marginTop: 30,
  },

  message: {
    color: colors.text,
    textAlign: "center",
    marginTop: 25,
  },

  restaurantCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    marginBottom: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.gold,
  },

  imageContainer: {
    position: "relative",
  },

  restaurantImage: {
    width: "100%",
    height: 190,
  },

  noImage: {
    height: 190,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.white,
  },

  favoriteButton: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.white,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },

  restaurantInfo: {
    padding: 16,
  },

  restaurantName: {
    fontSize: 19,
    fontWeight: "bold",
    color: colors.primary,
  },

  restaurantCity: {
    fontSize: 13,
    color: colors.secondary,
    fontWeight: "600",
    marginTop: 5,
  },

  restaurantDescription: {
    fontSize: 14,
    color: colors.text,
    marginTop: 9,
    lineHeight: 21,
  },

  detailsLink: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
    gap: 7,
  },

  detailsText: {
    color: colors.secondary,
    fontSize: 13,
    fontWeight: "bold",
  },
});
