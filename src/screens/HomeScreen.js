import React, { useState, useEffect, useRef, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  Image,
  ImageBackground,
  TextInput,
  TouchableOpacity,
  StatusBar,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";
import colors from "../utils/colors";
import { AuthContext } from "../context/AuthContext";
import TopRestaurants from "../components/TopRestaurants";

const carouselImages = [
  {
    id: "1",
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=600",
  },
  {
    id: "2",
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=600",
  },
  {
    id: "3",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600",
  },
  {
    id: "4",
    image: "https://images.unsplash.com/photo-1512813195386-6cf811ad3542?w=600",
  },
];

const infiniteImages = [
  ...carouselImages,
  ...carouselImages,
  ...carouselImages,
];

const destinations = [
  {
    name: "Marrakech",
    image: require("../assets/marrakech.png"),
  },
  {
    name: "Casablanca",
    image: require("../assets/casablanca.png"),
  },
  {
    name: "Rabat",
    image: require("../assets/rabat.png"),
  },
  {
    name: "Chefchaouen",
    image: {
      uri: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=600",
    },
  },
  {
    name: "Ouzoud",
    image: {
      uri: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=600",
    },
  },
];

export default function HomeScreen({ navigation }) {
  const { user, logout } = useContext(AuthContext);

  const [searchText, setSearchText] = useState("");

  const carouselRef = useRef(null);
  const currentIndex = useRef(0);
  const isResetting = useRef(false);

  // Start from the middle set of images
  useEffect(() => {
    const timer = setTimeout(() => {
      carouselRef.current?.scrollToOffset({
        offset: carouselImages.length * 157,
        animated: false,
      });

      currentIndex.current = carouselImages.length;
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Automatic infinite carousel
  useEffect(() => {
    const interval = setInterval(() => {
      if (isResetting.current) return;

      currentIndex.current += 1;

      carouselRef.current?.scrollToOffset({
        offset: currentIndex.current * 157,
        animated: true,
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const requireLogin = (selectedCity = null) => {
    if (!user) {
      navigation.getParent()?.navigate("Auth", {
        screen: "Login",
        params: selectedCity ? { selectedCity } : undefined,
      });
    }
  };

  // Logout
  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.log("Logout error:", error);
    }
  };

  const handleCarouselScroll = (event) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / 157);

    if (index >= carouselImages.length * 2 || index < carouselImages.length) {
      isResetting.current = true;

      const newIndex = carouselImages.length + (index % carouselImages.length);

      currentIndex.current = newIndex;

      carouselRef.current?.scrollToOffset({
        offset: newIndex * 157,
        animated: false,
      });

      requestAnimationFrame(() => {
        isResetting.current = false;
      });
    } else {
      currentIndex.current = index;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <ImageBackground
          source={{
            uri: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1000",
          }}
          style={styles.hero}
          imageStyle={styles.heroImage}
        >
          <View style={styles.heroOverlay}>
            {/* Top Header */}
            <View style={styles.topHeader}>
              <Text style={styles.logo}>JOURNEY EXPLORER</Text>

              <View style={styles.authButtons}>
                {user ? (
                  <TouchableOpacity
                    style={styles.authButton}
                    onPress={handleLogout}
                  >
                    <Ionicons
                      name="log-out-outline"
                      size={22}
                      color={colors.white}
                    />
                    <Text style={styles.authButtonText}>Logout</Text>
                  </TouchableOpacity>
                ) : (
                  <>
                    <TouchableOpacity
                      style={styles.authButton}
                      onPress={() =>
                        navigation.getParent()?.navigate("Auth", {
                          screen: "Login",
                        })
                      }
                    >
                      <Ionicons
                        name="log-in-outline"
                        size={22}
                        color={colors.white}
                      />
                      <Text style={styles.authButtonText}>Login</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.authButton}
                      onPress={() =>
                        navigation.getParent()?.navigate("Auth", {
                          screen: "Register",
                        })
                      }
                    >
                      <Ionicons
                        name="person-add-outline"
                        size={22}
                        color={colors.white}
                      />
                      <Text style={styles.authButtonText}>Register</Text>
                    </TouchableOpacity>
                  </>
                )}
              </View>
            </View>

            <View style={styles.heroContent}>
              <Text style={styles.heroSubtitle}>DISCOVER THE WORLD</Text>

              <Text style={styles.heroTitle}>
                Explore the beauty of Morocco
              </Text>

              <Text style={styles.heroDescription}>
                Discover amazing destinations, hotels and restaurants.
              </Text>

              <TouchableOpacity
                style={styles.startButton}
                onPress={requireLogin}
              >
                <Text style={styles.startButtonText}>Start now →</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ImageBackground>

        {/* Infinite Image Carousel */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Discover Morocco</Text>

          <FlatList
            ref={carouselRef}
            data={infiniteImages}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item, index) => `${item.id}-${index}`}
            snapToInterval={157}
            decelerationRate="fast"
            getItemLayout={(data, index) => ({
              length: 157,
              offset: 157 * index,
              index,
            })}
            onMomentumScrollEnd={handleCarouselScroll}
            renderItem={({ item }) => (
              <Image
                source={{ uri: item.image }}
                style={styles.carouselImage}
              />
            )}
          />
        </View>

        {/* Search Section */}
        <View style={styles.searchSection}>
          <Text style={styles.sectionTitle}>Where do you want to go?</Text>

          <View style={styles.searchRow}>
            <TextInput
              style={styles.searchInput}
              placeholder="City or keyword..."
              placeholderTextColor="#777777"
              value={searchText}
              onChangeText={setSearchText}
            />

            <TouchableOpacity
              style={styles.inspireButton}
              onPress={() => requireLogin(searchText.trim())}
            >
              <Text style={styles.inspireText}>INSPIRE ME</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Top Destinations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Destinations</Text>

          <View style={styles.destinationGrid}>
            {destinations.map((destination) => (
              <TouchableOpacity
                key={destination.name}
                style={styles.destinationCard}
                onPress={() => requireLogin(destination.name)}
              >
                <ImageBackground
                  source={destination.image}
                  style={styles.destinationImage}
                  imageStyle={styles.destinationImageRadius}
                >
                  <View style={styles.destinationOverlay}>
                    <Text style={styles.destinationName}>
                      {destination.name}
                    </Text>
                  </View>
                </ImageBackground>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <TopRestaurants navigation={navigation} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  hero: {
    height: 390,
    justifyContent: "center",
  },

  heroImage: {
    resizeMode: "cover",
  },

  heroOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.48)",
    padding: 25,
    justifyContent: "space-between",
  },

  topHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    color: colors.white,
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 2,
    flexShrink: 1,
  },

  authButtons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  authButton: {
    alignItems: "center",
    justifyContent: "center",
  },

  authButtonText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: "600",
    marginTop: 3,
  },

  heroContent: {
    marginBottom: 25,
  },

  heroSubtitle: {
    color: colors.gold,
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 10,
  },

  heroTitle: {
    color: colors.white,
    fontSize: 34,
    fontWeight: "bold",
    marginBottom: 12,
  },

  heroDescription: {
    color: colors.white,
    fontSize: 15,
    lineHeight: 23,
    marginBottom: 20,
  },

  startButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 25,
    alignSelf: "flex-start",
  },

  startButtonText: {
    color: colors.white,
    fontWeight: "bold",
    fontSize: 15,
  },

  section: {
    paddingHorizontal: 20,
    marginTop: 28,
  },

  sectionTitle: {
    fontSize: 23,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 18,
  },

  carouselImage: {
    width: 145,
    height: 155,
    borderRadius: 14,
    marginRight: 12,
  },

  searchSection: {
    paddingHorizontal: 20,
    marginTop: 32,
  },

  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  searchInput: {
    flex: 1,
    height: 50,
    backgroundColor: colors.white,
    borderRadius: 25,
    paddingHorizontal: 18,
    fontSize: 15,
    color: colors.text,
  },

  inspireButton: {
    backgroundColor: colors.primary,
    height: 50,
    paddingHorizontal: 15,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },

  inspireText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "bold",
  },

  destinationGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  destinationCard: {
    width: "48%",
    marginBottom: 14,
  },

  destinationImage: {
    height: 155,
    justifyContent: "flex-end",
  },

  destinationImageRadius: {
    borderRadius: 14,
  },

  destinationOverlay: {
    backgroundColor: "rgba(0,0,0,0.35)",
    padding: 12,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 14,
  },

  destinationName: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
  },
});
