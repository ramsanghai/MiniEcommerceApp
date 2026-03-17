import React from "react";
import { View, Image } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeScreen from "../screens/HomeScreen";
import ShopScreen from "../screens/ShopScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
           tabBarActiveBackgroundColor: "transparent",
            tabBarInactiveBackgroundColor: "transparent",

        tabBarStyle: {
          height: 70,
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0
        },

        tabBarIcon: ({ focused }) => {

          let icon;

          if (route.name === "Home") {
           icon = { uri: "https://img.icons8.com/ios-filled/50/home.png" };
          }
          else if (route.name === "Shop") {
            icon = { uri: "https://img.icons8.com/ios-filled/50/shop.png" };
          }
          else if (route.name === "Favorites") {
            icon = { uri: "https://img.icons8.com/ios-filled/50/like.png" };
          }
          else if (route.name === "Profile") {
            icon = { uri: "https://img.icons8.com/ios-filled/50/user.png" };
          }

          return (
            <View style={{ alignItems: "center" }}>

              <Image
                source={icon}
                style={{ width: 24, height: 24 }}
              />

              {focused && (
                <View
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: 3,
                    backgroundColor: "#000",
                    marginTop: 4
                  }}
                />
              )}

            </View>
          );
        }
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Shop" component={ShopScreen} />
      <Tab.Screen name="Favorites" component={FavoritesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export default TabNavigator;