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
import { getRestaurantImageSource } from "../utils/restaurantImages";
import { getRestaurantMenu } from "../data/restaurantMenus";

export default function RestaurantDetailsScreen({ route, navigation }) {
  const { restaurant, returnTo } = route.params;
  const restaurantMenu = getRestaurantMenu(restaurant.name);
  const imageSource = getRestaurantImageSource(restaurant);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.imageContainer}>
        {imageSource ? (
          <Image
            source={imageSource}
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
          onPress={() =>
            navigation.navigate(
              returnTo === "Favorites" || returnTo === "Home" ? returnTo : "Restaurants"
            )
          }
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
          <Text style={styles.currency}>Sample menu</Text>
        </View>
        <Text style={styles.description}>Illustrative prices in MAD.</Text>

        {restaurantMenu.length === 0 ? (
          <Text style={styles.description}>
            Menu information is not available yet.
          </Text>
        ) : (
          restaurantMenu.map(([name, price]) => (
            <View key={name} style={styles.menuItem}>
              <Text style={styles.dishName}>{name}</Text>
              <Text style={styles.price}>{price} MAD</Text>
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
