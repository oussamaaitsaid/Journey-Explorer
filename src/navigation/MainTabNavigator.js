
import React, { useContext, useRef, useEffect, useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Pressable,
} from "react-native";

import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import RestaurantsScreen from "../screens/RestaurantsScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import RestaurantDetailsScreen from "../screens/RestaurantDetailsScreen";

import { AuthContext } from "../context/AuthContext";
import colors from "../utils/colors";

const Tab = createBottomTabNavigator();

const categories = [
  { name: "Hotels", icon: "bed-outline" },
  { name: "Restaurants", icon: "restaurant-outline" },
  { name: "Tourist Places", icon: "location-outline" },
];

function PlaceholderScreen({ title }) {
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderTitle}>{title}</Text>
      <Text style={styles.placeholderText}>
        This screen will be implemented by the responsible teammate.
      </Text>
    </View>
  );
}

function CustomTabBar({ state, navigation, user }) {
  const [menuTab, setMenuTab] = useState(null);
  const animation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(animation, {
      toValue: menuTab ? 1 : 0,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [menuTab]);

  const handleTabPress = (route) => {
    const tabName = route.name;

    if (tabName === "Explore" || tabName === "Favorites") {
      if (!user) {
        setMenuTab(null);
        navigation.getParent()?.navigate("Auth", {
          screen: "Login",
        });
        return;
      }

      setMenuTab(menuTab === tabName ? null : tabName);
      return;
    }

    setMenuTab(null);

    if (tabName === "Profile" && !user) {
      navigation.getParent()?.navigate("Auth", {
        screen: "Login",
      });
      return;
    }

    const event = navigation.emit({
      type: "tabPress",
      target: route.key,
      canPreventDefault: true,
    });

    if (!event.defaultPrevented) {
      navigation.navigate(route.name);
    }
  };

  const menuOpacity = animation;

  const menuTranslate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [15, 0],
  });

  return (
    <View style={styles.tabBarContainer}>
      {menuTab && (
        <Pressable
          style={styles.dismissArea}
          onPress={() => setMenuTab(null)}
        />
      )}

      {menuTab && (
        <Animated.View
          style={[
            styles.menu,
            {
              left: menuTab === "Explore" ? "37.5%" : "62.5%",
              opacity: menuOpacity,
              transform: [
                { translateX: -95 },
                { translateY: menuTranslate },
              ],
            },
          ]}
        >
          {categories.map((category, index) => (
            <TouchableOpacity
              key={category.name}
              style={[
                styles.categoryItem,
                index === categories.length - 1 && styles.lastCategory,
              ]}
              activeOpacity={0.7}
              onPress={() => {
                const selectedMenu = menuTab;
                setMenuTab(null);

                if (category.name === "Restaurants") {
                  navigation.navigate(
                    selectedMenu === "Favorites"
                      ? "Favorites"
                      : "Restaurants"
                  );
                }
              }}
            >
              <Ionicons
                name={category.icon}
                size={20}
                color={colors.primary}
              />

              <Text style={styles.categoryText}>
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </Animated.View>
      )}

      <View style={styles.tabBar}>
        {state.routes
          .filter((route) => route.name !== "Restaurants" && route.name !== "RestaurantDetails")
          .map((route) => {
            const index = state.routes.indexOf(route);
            const focused = state.index === index;
            const activeMenu = menuTab === route.name;

            let iconName;

            switch (route.name) {
              case "Home":
                iconName = "home-outline";
                break;
              case "Explore":
                iconName = "compass-outline";
                break;
              case "Favorites":
                iconName = "heart-outline";
                break;
              case "Profile":
                iconName = "person-outline";
                break;
              default:
                iconName = "ellipse-outline";
            }

            return (
              <TouchableOpacity
                key={route.key}
                style={styles.tabItem}
                activeOpacity={0.75}
                onPress={() => handleTabPress(route)}
              >
                <Ionicons
                  name={iconName}
                  size={23}
                  color={
                    focused || activeMenu
                      ? colors.secondary
                      : colors.text
                  }
                />

                <Text
                  style={[
                    styles.tabLabel,
                    (focused || activeMenu) && styles.activeTabLabel,
                  ]}
                >
                  {route.name}
                </Text>
              </TouchableOpacity>
            );
          })}
      </View>
    </View>
  );
}

export default function MainTabNavigator() {
  const { user } = useContext(AuthContext);

  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} user={user} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Explore"
        component={() => <PlaceholderScreen title="Explore" />}
      />

      <Tab.Screen
        name="Favorites"
        component={FavoritesScreen}
      />

      <Tab.Screen
        name="Profile"
        component={() => <PlaceholderScreen title="Profile" />}
      />

      <Tab.Screen
        name="Restaurants"
        component={RestaurantsScreen}
        options={{
          tabBarButton: () => null,
        }}
      />

      <Tab.Screen
        name="RestaurantDetails"
        component={RestaurantDetailsScreen}
        options={{
          tabBarButton: () => null,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    backgroundColor: colors.white,
    position: "relative",
    zIndex: 10,
  },

  dismissArea: {
    position: "absolute",
    left: -1000,
    right: -1000,
    top: -1000,
    bottom: 0,
    zIndex: 1,
  },

  tabBar: {
    height: 65,
    flexDirection: "row",
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.background,
    paddingBottom: 8,
    paddingTop: 8,
    zIndex: 2,
  },

  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  tabLabel: {
    fontSize: 11,
    color: colors.text,
    fontWeight: "500",
  },

  activeTabLabel: {
    color: colors.secondary,
    fontWeight: "700",
  },

  menu: {
    position: "absolute",
    bottom: 76,
    width: 190,
    backgroundColor: colors.white,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
    zIndex: 5,
  },

  categoryItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.background,
  },

  lastCategory: {
    borderBottomWidth: 0,
  },

  categoryText: {
    fontSize: 14,
    color: colors.text,
    fontWeight: "500",
  },

  placeholder: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  placeholderTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 10,
  },

  placeholderText: {
    fontSize: 14,
    color: colors.text,
    textAlign: "center",
  },
});
