import { Stack } from "expo-router";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { styles } from "../styles/styles"
import { colors } from "../styles/colors"

import { Modal, View, Text, Pressable } from "react-native";



SplashScreen.preventAutoHideAsync();

export default function RootLayout() {

  const [loaded] = useFonts({
    AlteHaasBold: require("../../assets/fonts/AlteHaasGroteskBold.ttf"),
  });

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;

  return (
    <Tabs screenOptions={{
        headerShown: false,
        tabBarStyle: { 
          backgroundColor: "#F8FFD5",
          height: 120,
          paddingTop: 10
        },
        tabBarActiveTintColor: "#000000",

  
    }} >
    <Tabs.Screen
      name="index"
      options={{
        title: "home",
        tabBarIconStyle: { height: 38 },
        tabBarIcon: ({ color }) => (
          <Ionicons name="home" color={color as string} size={20} />
        ),
      }}
      />

      <Tabs.Screen
      name="add"
      options={{
        title:"add",
        tabBarIconStyle: { width: 64, height: 39 },
        tabBarIcon: ({ focused }) => (
        <View
          style={[
            styles.addPill,
            { backgroundColor: focused ? colors.accent : "#A0A890" },
          ]}
        >
          <Ionicons name="add" color={colors.mainYellow} size={26} />
        </View>
      ),
      }}
      />

      <Tabs.Screen
      name="closet"
      options={{
        title:"closet",
        tabBarIconStyle: { height: 38 },
        tabBarIcon: ({ color }) => (
          <Ionicons name="shirt" color={color as string} size={20} />
        ),
      }}
      />

      <Tabs.Screen
      name="looks"
      options={{
        title:"looks",
        tabBarIconStyle: { height: 38 },
        tabBarIcon: ({ color }) => (
          <Ionicons name="grid" color={color as string} size={20} />
        ),
      }}
      />
    </Tabs>


  );
}

