// app/(tabs)/profile.tsx
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useAuthStore } from "@/stores/authStore";
import { authService } from "@/services/authService";

export default function ProfileScreen() {
  const { user } = useAuthStore();

  async function handleLogout() {
    await authService.logout();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.name}>
        {user?.first_name} {user?.last_name}
      </Text>
      <Text style={styles.email}>{user?.email}</Text>

      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 24 },
  name: { fontSize: 22, fontWeight: "700", marginBottom: 4 },
  email: { fontSize: 14, color: "#6b7280", marginBottom: 32 },
  button: { backgroundColor: "#dc2626", borderRadius: 8, paddingVertical: 12, paddingHorizontal: 32 },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
});