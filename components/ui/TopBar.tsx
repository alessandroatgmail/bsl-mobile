// components/ui/TopBar.tsx
// Black top bar with logo on the left.
// Always black regardless of light/dark theme.

import { View, StyleSheet, Platform, Text } from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Colors } from "@/constants/colors";

export function TopBar() {
  // SafeAreaInsets gives us the status bar height on each device
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.inner}>

       <Image
          source={require("@/assets/images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.light.topBar,   // always black
    width: "100%",
  },
  inner: {
      height: 52,
      paddingHorizontal: 16,
      justifyContent: "center",
    },
  logo: {
    height: 32,
    width: 120,
    backgroundColor: "transparent",
  },
});