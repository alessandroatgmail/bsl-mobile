import { View, Text, StyleSheet, useColorScheme } from "react-native";
import { Colors } from "@/constants/colors";
import i18n from "@/constants/i18n";

export default function MyEventsScreen() {
  const colors = Colors[useColorScheme() ?? "light"];
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.text, { color: colors.text }]}>
        {i18n.t("myEvents.title")}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  text: { fontSize: 20, fontWeight: "600" },
});