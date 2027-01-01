import React, { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import api from "../services/api";
import colors from "../utils/colors";
import { getRestaurantImageSource } from "../utils/restaurantImages";

// Editorial selection until the database has restaurant ratings.
const featuredNames = ["Al-Mounia", "La Sqala", "Nomad", "Dar Naji", "Pure Passion"];

export default function TopRestaurants({ navigation }) {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      setLoading(true);
      setError(false);

      api.get("/api/restaurants")
        .then(({ data }) => {
          if (!active) return;
          const rows = data.restaurants || [];
          setRestaurants(
            featuredNames
              .map((name) => rows.find((restaurant) => restaurant.name === name))
              .filter(Boolean)
          );
        })
        .catch(() => {
          if (active) setError(true);
        })
        .finally(() => {
          if (active) setLoading(false);
        });

      return () => { active = false; };
    }, [attempt])
  );

  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.title}>Top Restaurants</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate("Restaurants")}
        >
          <Text style={styles.link}>See all</Text>
        </Pressable>
      </View>

      {loading ? (
        <ActivityIndicator color={colors.primary} />
      ) : error ? (
        <View style={styles.messageRow}>
          <Text style={styles.message}>Unable to load restaurants.</Text>
          <Pressable accessibilityRole="button" onPress={() => setAttempt((n) => n + 1)}>
            <Text style={styles.link}>Retry</Text>
          </Pressable>
        </View>
      ) : restaurants.length === 0 ? (
        <Text style={styles.message}>No featured restaurants available.</Text>
      ) : (
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {restaurants.map((restaurant) => {
            const source = getRestaurantImageSource(restaurant);
            return (
              <Pressable
                key={restaurant.id}
                style={styles.card}
                accessibilityRole="button"
                accessibilityLabel={`View details for ${restaurant.name}`}
                onPress={() =>
                  navigation.navigate("RestaurantDetails", { restaurant, returnTo: "Home" })
                }
              >
                {source ? (
                  <Image source={source} style={styles.image} resizeMode="cover" />
                ) : (
                  <View style={[styles.image, styles.placeholder]}>
                    <Ionicons name="restaurant-outline" size={32} color={colors.secondary} />
                  </View>
                )}
                <View style={styles.cardContent}>
                  <Text style={styles.name} numberOfLines={1}>{restaurant.name}</Text>
                  <Text style={styles.city}>{restaurant.city}</Text>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { marginTop: 28, paddingHorizontal: 20 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  title: { fontSize: 23, fontWeight: "bold", color: colors.primary },
  link: { color: colors.secondary, fontWeight: "700", paddingVertical: 6 },
  card: {
    width: 195,
    marginRight: 12,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: colors.white,
  },
  image: { width: "100%", height: 125 },
  placeholder: {
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  cardContent: { padding: 12 },
  name: { fontSize: 16, fontWeight: "bold", color: colors.primary },
  city: { fontSize: 14, color: colors.secondary, marginTop: 4 },
  messageRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  message: { color: colors.text, fontSize: 14 },
});
