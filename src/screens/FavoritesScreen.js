
import React, { useContext, useCallback, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  Pressable,
} from "react-native";

import { useFocusEffect, useNavigation } from "@react-navigation/native";

import { AuthContext } from "../context/AuthContext";
import colors from "../utils/colors";
import api from "../services/api";
import { getRestaurantImageSource } from "../utils/restaurantImages";

export default function FavoritesScreen() {
  const navigation = useNavigation();
  const { token } = useContext(AuthContext);

  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchFavorites = useCallback(async () => {
    if (!token) {
      setFavorites([]);
      setLoading(false);
      setError("Please log in to see your favorites.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/favorites", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setFavorites(response.data.favorites || []);
    } catch (err) {
      console.error(
        "Favorites loading error:",
        err.response?.data || err.message
      );

      setError("Unable to load your favorites. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useFocusEffect(
    useCallback(() => {
      fetchFavorites();
    }, [fetchFavorites])
  );

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.message}>Loading favorites...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>My Favorites</Text>

      {favorites.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No favorites yet</Text>

          <Text style={styles.message}>
            Your favorite restaurants will appear here.
          </Text>
        </View>
      ) : (
        favorites.map((restaurant) => {
          const imageSource = getRestaurantImageSource(restaurant);
          return (
          <Pressable
            key={restaurant.id}
            style={styles.card}
            accessibilityRole="button"
            accessibilityLabel={`View details for ${restaurant.name}`}
            onPress={() =>
              navigation.navigate("RestaurantDetails", { restaurant, returnTo: "Favorites" })
            }
          >
            {imageSource ? (
              <Image
                source={imageSource}
                style={styles.image}
                resizeMode="cover"
              />
            ) : null}

            <View style={styles.cardContent}>
              <Text style={styles.restaurantName}>
                {restaurant.name}
              </Text>

              <Text style={styles.city}>
                {restaurant.city}
              </Text>

              <Text style={styles.description}>
                {restaurant.description}
              </Text>
            </View>
          </Pressable>
          );
        })
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.background,
    padding: 20,
  },

  title: {
  fontSize: 26,
  fontWeight: "bold",
  color: colors.primary,
  marginBottom: 25,
  marginTop: 40,
},

  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    marginBottom: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: colors.gold,
  },

  image: {
    width: "100%",
    height: 180,
  },

  cardContent: {
    padding: 15,
  },

  restaurantName: {
    fontSize: 19,
    fontWeight: "bold",
    color: colors.primary,
  },

  city: {
    fontSize: 14,
    color: colors.secondary,
    marginTop: 5,
    fontWeight: "600",
  },

  description: {
    fontSize: 14,
    color: colors.text,
    marginTop: 8,
    lineHeight: 21,
  },

  emptyContainer: {
    alignItems: "center",
    marginTop: 80,
  },

  emptyTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 10,
  },

  message: {
    fontSize: 14,
    color: colors.text,
    marginTop: 10,
    textAlign: "center",
  },

  error: {
    color: "red",
    fontSize: 15,
    textAlign: "center",
  },
});
