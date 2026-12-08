import { useEffect, useState } from "react";
import { View } from "react-native";
import { Tabs, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { styles } from "../styles/styles";
import { colors } from "../styles/colors";
import AddSheet from "../components/AddSheet";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const router = useRouter();
  const [sheetOpen, setSheetOpen] = useState(false);

  const [loaded] = useFonts({
    AlteHaasBold: require("../../assets/fonts/AlteHaasGroteskBold.ttf"),
  });

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  function handlePick(choice: "piece" | "look") {
    setSheetOpen(false);
    router.push(choice === "piece" ? "/add" : "/plan");
  }

  if (!loaded) return null;

  return (
    <>
      <Tabs
        // back arrows return to the page you came from, not always home
        backBehavior="history"
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: "#F8FFD5",
            height: 120,
            paddingTop: 10,
          },
          tabBarActiveTintColor: "#000000",
        }}
      >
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
            title: "add",
            tabBarAccessibilityLabel: "add a piece or a look",
            tabBarIconStyle: { width: 64, height: 39 },
            tabBarIcon: () => (
              <View
                style={[
                  styles.addPill,
                  { backgroundColor: sheetOpen ? "#A0A890" : colors.accent },
                ]}
              >
                <Ionicons name="add" color={colors.mainYellow} size={26} />
              </View>
            ),
          }}
          listeners={{
            tabPress: (e) => {
              e.preventDefault();
              setSheetOpen(true);
            },
          }}
        />

        <Tabs.Screen
          name="closet"
          options={{
            title: "closet",
            tabBarIconStyle: { height: 38 },
            tabBarIcon: ({ color }) => (
              <Ionicons name="shirt" color={color as string} size={20} />
            ),
          }}
        />

        <Tabs.Screen
          name="looks"
          options={{
            title: "looks",
            tabBarIconStyle: { height: 38 },
            tabBarIcon: ({ color }) => (
              <Ionicons name="grid" color={color as string} size={20} />
            ),
          }}
        />

        {/* pages that shouldn't show in the tab bar */}
        {/* hide the button AND its slot; href: null would make the route unreachable */}
        <Tabs.Screen
          name="plan"
          options={{ tabBarButton: () => null, tabBarItemStyle: { display: "none" } }}
        />
        <Tabs.Screen
          name="piece/[id]"
          options={{ tabBarButton: () => null, tabBarItemStyle: { display: "none" } }}
        />
      </Tabs>

      <AddSheet
        visible={sheetOpen}
        onClose={() => setSheetOpen(false)}
        onPick={handlePick}
      />
    </>
  );
}