// app/(tabs)/_layout.tsx
// Main layout for authenticated screens.
// Renders the TopBar above all tab screens,
// and the tab bar at the bottom.

import { View, StyleSheet, useColorScheme } from "react-native";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { TopBar } from "@/components/ui/TopBar";
import { Colors } from "@/constants/colors";
import i18n from "@/constants/i18n";

export default function TabsLayout() {
  // Detect system theme (light/dark)
  const scheme = useColorScheme() ?? "light";
  const colors = Colors[scheme];

  return (
    // Outer container fills the entire screen
    <View style={styles.root}>

      {/* Top bar — always visible above tab content */}
      <TopBar />

      {/* Tab navigator fills the remaining space below the top bar */}
      <Tabs
        screenOptions={{
          // Hide the default Expo Router header (we use our own TopBar)
          headerShown: false,

          // Tab bar styling
          tabBarStyle: {
            backgroundColor: colors.surface,
            borderTopColor: colors.border,
          },
          tabBarActiveTintColor: colors.iconActive,
          tabBarInactiveTintColor: colors.icon,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: i18n.t("tabs.home"),
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="home-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="calendar"
          options={{
            title: i18n.t("tabs.calendar"),
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="calendar-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="my-events"
          options={{
            title: i18n.t("tabs.myEvents"),
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="ticket-outline" size={size} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="profile"
          options={{
            title: i18n.t("tabs.profile"),
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person-outline" size={size} color={color} />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,   // fills the entire screen
  },
});