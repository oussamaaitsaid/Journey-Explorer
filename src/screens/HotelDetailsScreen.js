
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import colors from "../utils/colors";
import getHotelImage from "../utils/hotelImages";

const FAVORITES_KEY = "@maroc_explore_favorites";

export default function HotelDetailsScreen({ route, navigation }) {
  const { hotel } = route.params;

  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const imageSource = getHotelImage(hotel);

  const hotelKey = hotel.id || hotel.name;

  const hasRating =
    hotel.rating !== null &&
    hotel.rating !== undefined &&
    hotel.rating !== "";

  const hasPrice =
    hotel.price !== null &&
    hotel.price !== undefined &&
    hotel.price !== "";

  const description =
    hotel.description ||
    `Discover this hotel located in ${hotel.city}, Morocco.`;

  const amenities = hotel.amenities || [];

  // Check whether the hotel is already a favorite
  useEffect(() => {
    const checkFavorite = async () => {
      try {
        const storedFavorites = await AsyncStorage.getItem(FAVORITES_KEY);
        const favorites = storedFavorites
          ? JSON.parse(storedFavorites)
          : [];

        setIsFavorite(
          favorites.some(
            (item) => (item.id || item.name) === hotelKey
          )
        );
      } catch (error) {
        Alert.alert("Error", "Unable to load your favorites.");
      } finally {
        setIsLoading(false);
      }
    };

    checkFavorite();
  }, [hotelKey]);

  // Add or remove the hotel from favorites
  const toggleFavorite = async () => {
    try {
      const storedFavorites = await AsyncStorage.getItem(FAVORITES_KEY);
      const favorites = storedFavorites
        ? JSON.parse(storedFavorites)
        : [];

      const alreadyFavorite = favorites.some(
        (item) => (item.id || item.name) === hotelKey
      );

      let updatedFavorites;

      if (alreadyFavorite) {
        updatedFavorites = favorites.filter(
          (item) => (item.id || item.name) !== hotelKey
        );

        setIsFavorite(false);
        Alert.alert("Favorites", "Hotel removed from your favorites.");
      } else {
        updatedFavorites = [...favorites, hotel];

        setIsFavorite(true);
        Alert.alert("Favorites", "Hotel added to your favorites.");
      }

      await AsyncStorage.setItem(
        FAVORITES_KEY,
        JSON.stringify(updatedFavorites)
      );
    } catch (error) {
      Alert.alert("Error", "Unable to update your favorites.");
    }
  };

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons
            name="arrow-back"
            size={22}
            color={colors.primary}
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          Hotel Details
        </Text>
      </View>

      {/* Hotel image */}
      <View style={styles.imageContainer}>
        <Image
          source={imageSource}
          style={styles.hotelImage}
          resizeMode="cover"
        />

        <View style={styles.imageBadge}>
          <Ionicons
            name="location"
            size={13}
            color={colors.white}
          />

          <Text style={styles.imageBadgeText}>
            {hotel.city}
          </Text>
        </View>
      </View>

      {/* Main information */}
      <View style={styles.content}>
        <View style={styles.cityRating}>
          <Text style={styles.city}>
            {hotel.city}
          </Text>

          {hasRating && (
            <View style={styles.rating}>
              <Ionicons
                name="star"
                size={16}
                color="#D6B77A"
              />

              <Text style={styles.ratingText}>
                {hotel.rating}
              </Text>
            </View>
          )}
        </View>

        <Text style={styles.hotelName}>
          {hotel.name}
        </Text>

        {/* Price */}
        <View style={styles.priceContainer}>
          {hasPrice ? (
            <>
              <Text style={styles.price}>
                {hotel.price} DH
              </Text>

              <Text style={styles.priceLabel}>
                / night
              </Text>
            </>
          ) : (
            <Text style={styles.unavailableText}>
              Price not available
            </Text>
          )}
        </View>

        <View style={styles.divider} />

        {/* Description */}
        <Text style={styles.sectionTitle}>
          About this hotel
        </Text>

        <Text style={styles.description}>
          {description}
        </Text>

        {/* Address */}
        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>
          Location
        </Text>

        <View style={styles.locationContainer}>
          <View style={styles.locationIcon}>
            <Ionicons
              name="location-outline"
              size={22}
              color={colors.secondary}
            />
          </View>

          <View style={styles.locationInfo}>
            <Text style={styles.locationText}>
              {hotel.address || `${hotel.city}, Morocco`}
            </Text>

            <Text style={styles.locationCountry}>
              Morocco
            </Text>
          </View>
        </View>

        {/* Amenities */}
        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>
          Amenities & Services
        </Text>

        {amenities.length > 0 ? (
          <View style={styles.amenitiesContainer}>
            {amenities.map((amenity, index) => (
              <View
                key={`${amenity}-${index}`}
                style={styles.amenityItem}
              >
                <Ionicons
                  name="checkmark-circle"
                  size={17}
                  color={colors.secondary}
                />

                <Text style={styles.amenityText}>
                  {amenity}
                </Text>
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.unavailableText}>
            No amenities information available.
          </Text>
        )}

        {/* Hotel category */}
        {hotel.stars && (
          <View style={styles.starsContainer}>
            {Array.from(
              { length: Math.min(Number(hotel.stars), 5) },
              (_, index) => (
                <Ionicons
                  key={index}
                  name="star"
                  size={18}
                  color="#D6B77A"
                />
              )
            )}

            <Text style={styles.starsText}>
              {hotel.stars}-star hotel
            </Text>
          </View>
        )}

        {/* Add to Favorites */}
        <TouchableOpacity
          style={[
            styles.favoriteButton,
            isFavorite && styles.favoriteButtonActive,
          ]}
          activeOpacity={0.85}
          onPress={toggleFavorite}
          disabled={isLoading}
        >
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={21}
            color={colors.white}
          />

          <Text style={styles.favoriteButtonText}>
            {isLoading
              ? "Loading..."
              : isFavorite
              ? "Remove from Favorites"
              : "Add to Favorites"}
          </Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          Discover Morocco with MarocExplore
        </Text>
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
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 20,
    gap: 15,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: colors.primary,
  },

  imageContainer: {
    width: "100%",
    height: 260,
    backgroundColor: colors.white,
    position: "relative",
  },

  hotelImage: {
    width: "100%",
    height: "100%",
  },

  imageBadge: {
    position: "absolute",
    bottom: 15,
    left: 18,
    backgroundColor: colors.primary,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  imageBadgeText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "700",
  },

  content: {
    padding: 22,
  },

  cityRating: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  city: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.secondary,
  },

  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  ratingText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },

  hotelName: {
    fontSize: 27,
    fontWeight: "800",
    color: colors.primary,
    marginBottom: 12,
  },

  priceContainer: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 5,
  },

  price: {
    fontSize: 21,
    fontWeight: "800",
    color: colors.secondary,
  },

  priceLabel: {
    fontSize: 13,
    color: colors.text,
  },

  unavailableText: {
    fontSize: 13,
    color: colors.text,
    fontStyle: "italic",
  },

  divider: {
    height: 1,
    backgroundColor: "#E8E2D8",
    marginVertical: 24,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.primary,
    marginBottom: 13,
  },

  description: {
    fontSize: 14,
    lineHeight: 23,
    color: colors.text,
  },

  locationContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  locationIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: colors.white,
    justifyContent: "center",
    alignItems: "center",
  },

  locationInfo: {
    flex: 1,
  },

  locationText: {
    fontSize: 13,
    color: colors.primary,
    fontWeight: "600",
    lineHeight: 20,
  },

  locationCountry: {
    fontSize: 12,
    color: colors.text,
    marginTop: 3,
  },

  amenitiesContainer: {
    gap: 13,
  },

  amenityItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  amenityText: {
    fontSize: 13,
    color: colors.text,
  },

  starsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 25,
  },

  starsText: {
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
    marginLeft: 5,
  },

  favoriteButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 15,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    marginTop: 30,
  },

  favoriteButtonActive: {
    backgroundColor: colors.secondary,
  },

  favoriteButtonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: "800",
  },

  footerText: {
    fontSize: 11,
    color: colors.text,
    textAlign: "center",
    marginTop: 22,
    marginBottom: 15,
  },
});
