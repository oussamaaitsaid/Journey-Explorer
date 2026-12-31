import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HotelsScreen from "../screens/HotelsScreen";
import HotelDetailsScreen from "../screens/HotelDetailsScreen";

const Stack = createNativeStackNavigator();

export default function HotelsNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HotelsList" component={HotelsScreen} />
      <Stack.Screen name="HotelDetails" component={HotelDetailsScreen} />
    </Stack.Navigator>
  );
}