
import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

import colors from "../utils/colors";
import getHotelImage from "../utils/hotelImages";

const FAVORITES_KEY = "@maroc_explore_favorites";

export default function FavoritesScreen({ navigation }) {
  const [favorites, setFavorites] = useState([]);

  const loadFavorites = useCallback(async () => {
    try {
      const storedFavorites = await AsyncStorage.getItem(FAVORITES_KEY);
      setFavorites(storedFavorites ? JSON.parse(storedFavorites) : []);
    } catch (error) {
      console.log("Favorites loading error:", error);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [loadFavorites])
  );

  const removeFavorite = async (hotel) => {
    try {
      const updatedFavorites = favorites.filter(
        (item) => (item.id || item.name) !== (hotel.id || hotel.name)
      );

      await AsyncStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(updatedFavorites)
      );

      setFavorites(updatedFavorites);
    } catch (error) {
      Alert.alert("Error", "Unable to remove this hotel.");
    }
  };

  // Navigation vers HotelDetails dans HotelsNavigator
  const openDetails = (hotel) => {
    navigation.navigate("Hotels", {
      screen: "HotelDetails",
      params: { hotel },
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Favorites</Text>
        <Text style={styles.subtitle}>
          Your saved hotels in Morocco
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {favorites.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="heart-outline"
              size={65}
              color={colors.primary}
            />
            <Text style={styles.emptyTitle}>No favorites yet</Text>
            <Text style={styles.emptyText}>
              Add hotels to your favorites and they will appear here.
            </Text>
          </View>
        ) : (
          favorites.map((hotel) => (
            <View key={hotel.id || hotel.name} style={styles.card}>
              <TouchableOpacity
                activeOpacity={0.9}
                onPress={() => openDetails(hotel)}
              >
                <Image
                  source={getHotelImage(hotel)}
                  style={styles.image}
                />
              </TouchableOpacity>

              <View style={styles.cardContent}>
                <View style={styles.nameRow}>
                  <Text style={styles.hotelName}>{hotel.name}</Text>

                  <TouchableOpacity
                    onPress={() => removeFavorite(hotel)}
                    style={styles.heartButton}
                  >
                    <Ionicons
                      name="heart"
                      size={23}
                      color={colors.secondary}
                    />
                  </TouchableOpacity>
                </View>

                <Text style={styles.city}>
                  <Ionicons name="location-outline" size={14} />
                  {" "}{hotel.city}
                </Text>

                <View style={styles.bottomRow}>
                  <Text style={styles.price}>
                    {hotel.price != null
                      ? `${hotel.price} DH / night`
                      : "Price unavailable"}
                  </Text>

                  <TouchableOpacity
                    style={styles.detailsButton}
                    onPress={() => openDetails(hotel)}
                  >
                    <Text style={styles.detailsButtonText}>
                      View details
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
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
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.primary,
  },
  subtitle: {
    fontSize: 14,
    color: colors.text,
    marginTop: 5,
  },
  content: {
    paddingHorizontal: 18,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    marginBottom: 18,
    overflow: "hidden",
    elevation: 3,
  },
  image: {
    width: "100%",
    height: 175,
  },
  cardContent: {
    padding: 15,
  },
  nameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  hotelName: {
    flex: 1,
    fontSize: 17,
    fontWeight: "bold",
    color: colors.primary,
    marginRight: 10,
  },
  heartButton: {
    padding: 5,
  },
  city: {
    color: colors.text,
    fontSize: 13,
    marginTop: 8,
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 15,
  },
  price: {
    color: colors.secondary,
    fontWeight: "bold",
    fontSize: 14,
  },
  detailsButton: {
    backgroundColor: colors.primary,
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderRadius: 9,
  },
  detailsButtonText: {
    color: colors.white,
    fontWeight: "600",
    fontSize: 12,
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
    paddingTop: 100,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.primary,
    marginTop: 18,
  },
  emptyText: {
    fontSize: 14,
    color: colors.text,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 21,
  },
});
