import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import colors from "../utils/colors";

const menus = {
  "La Sqala": [
    { name: "Tajine de poulet au citron", price: "85 MAD" },
    { name: "Couscous marocain", price: "90 MAD" },
    { name: "Pastilla au poulet", price: "75 MAD" },
    { name: "Salade marocaine", price: "40 MAD" },
    { name: "Thé à la menthe", price: "20 MAD" },
  ],
  "Dar Naji": [
    { name: "Tajine de viande", price: "90 MAD" },
    { name: "Couscous royal", price: "110 MAD" },
    { name: "Pastilla", price: "80 MAD" },
    { name: "Thé marocain", price: "20 MAD" },
  ],
  Nomad: [
    { name: "Tajine de légumes", price: "95 MAD" },
    { name: "Salade Nomad", price: "75 MAD" },
    { name: "Couscous végétarien", price: "100 MAD" },
    { name: "Jus frais", price: "35 MAD" },
  ],
  "Pure Passion": [
    { name: "Poisson grillé", price: "150 MAD" },
    { name: "Plateau de fruits de mer", price: "220 MAD" },
    { name: "Salade fraîche", price: "75 MAD" },
    { name: "Dessert maison", price: "55 MAD" },
  ],
};

export default function RestaurantDetailsScreen({ route, navigation }) {
  const { restaurant } = route.params;
  const restaurantMenu = menus[restaurant.name] || [];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageContainer}>
        {restaurant.image_url ? (
          <Image
            source={{ uri: restaurant.image_url }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <View style={styles.noImage}>
            <Ionicons
              name="restaurant-outline"
              size={55}
              color={colors.secondary}
            />
          </View>
        )}

        {/* Bouton Retour */}
        <Pressable
          style={({ pressed }) => [
            styles.backButton,
            pressed && styles.backButtonPressed,
          ]}
          onPress={() => navigation.navigate("Restaurants")}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel="Retour aux restaurants"
        >
          <Ionicons
            name="arrow-back"
            size={27}
            color={colors.primary}
          />
        </Pressable>
      </View>

      <View style={styles.content}>
        <Text style={styles.name}>{restaurant.name}</Text>

        <View style={styles.cityRow}>
          <Ionicons
            name="location-outline"
            size={18}
            color={colors.secondary}
          />
          <Text style={styles.city}>{restaurant.city}</Text>
        </View>

        <Text style={styles.sectionTitle}>
          About this restaurant
        </Text>

        <Text style={styles.description}>
          {restaurant.description}
        </Text>

        <View style={styles.menuHeader}>
          <Text style={styles.sectionTitle}>Restaurant Menu</Text>
          <Text style={styles.currency}>Prices in MAD</Text>
        </View>

        {restaurantMenu.length === 0 ? (
          <Text style={styles.description}>
            Menu information is not available yet.
          </Text>
        ) : (
          restaurantMenu.map((item, index) => (
            <View key={index} style={styles.menuItem}>
              <Text style={styles.dishName}>{item.name}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>
          ))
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

  imageContainer: {
    position: "relative",
  },

  image: {
    width: "100%",
    height: 280,
  },

  noImage: {
    height: 280,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.white,
  },

  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    zIndex: 10,
  },

  backButtonPressed: {
    opacity: 0.6,
    transform: [{ scale: 0.95 }],
  },

  content: {
    padding: 22,
  },

  name: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.primary,
  },

  cityRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    gap: 6,
  },

  city: {
    fontSize: 15,
    color: colors.secondary,
    fontWeight: "600",
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.primary,
    marginTop: 25,
    marginBottom: 12,
  },

  description: {
    fontSize: 15,
    color: colors.text,
    lineHeight: 24,
  },

  menuHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  currency: {
    fontSize: 12,
    color: colors.secondary,
    marginTop: 25,
  },

  menuItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gold,
  },

  dishName: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
    marginRight: 10,
  },

  price: {
    fontSize: 15,
    fontWeight: "bold",
    color: colors.secondary,
  },
});
