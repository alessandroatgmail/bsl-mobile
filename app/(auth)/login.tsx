// app/(auth)/login.tsx
// Login screen — mirrors the web layout:
// centered card with icon, email/password inputs, orange submit button.
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  useColorScheme,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Image,
} from "react-native";
import { Colors } from "@/constants/colors";
import i18n from "@/constants/i18n";

// Brand colors — same as the web version
const BRAND_ORANGE = "#e67e22";
const BRAND_GOLD = "#d4b896";
const BRAND_DARK = "#2b2b2b";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const scheme = useColorScheme() ?? "light";
  const colors = Colors[scheme];

  async function handleSubmit() {
    setError("");
    setIsLoading(true);
    try {
      // TODO: connect authService.login({ email, password })
    } catch {
      setError(i18n.t("auth.loginError"));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: BRAND_DARK }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Card ─────────────────────────────────── */}
        <View style={styles.card}>

          {/* Logo centrato */}
          <Image
            source={require("@/assets/images/logo-b.png")}
            style={styles.logo}
            resizeMode="contain"
          />

          {/* ── Email field ──────────────────────── */}
          <View style={styles.fieldWrapper}>
            <Text style={styles.label}>{i18n.t("auth.email")}</Text>
            <TextInput
              style={styles.input}
              placeholder="tua@email.com"
              placeholderTextColor="#9ca3af"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              autoCorrect={false}
            />
          </View>

          {/* ── Password field ───────────────────── */}
          <View style={styles.fieldWrapper}>
            <Text style={styles.label}>{i18n.t("auth.password")}</Text>
            <TextInput
              style={styles.input}
              placeholder="Inserisci la tua password"
              placeholderTextColor="#9ca3af"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          {/* ── Error message ────────────────────── */}
          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          {/* ── Submit button ────────────────────── */}
          <TouchableOpacity
            style={[styles.button, isLoading && styles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={isLoading}
            activeOpacity={0.8}
          >
            {isLoading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.buttonText}>{i18n.t("auth.login")}</Text>
            )}
          </TouchableOpacity>

          {/* ── Register link ────────────────────── */}
          {/* Nested Text keeps the link inline with the text, like <span> in web */}
          <Text style={styles.registerText}>
            {i18n.t("auth.noAccount")}{" "}
            <Text
              style={styles.registerLink}
              onPress={() => router.push("/(auth)/register")}
            >
              {i18n.t("auth.register")}
            </Text>
          </Text>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },

  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 48,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 24,
    borderWidth: 1,
    borderColor: `${BRAND_GOLD}4D`,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },

  logo: {
    height: 32,
    width: 120,
    backgroundColor: "transparent",
    alignSelf: "center",
    marginBottom: 20,
  },

  fieldWrapper: {
    marginBottom: 16,
  },

  label: {
    fontSize: 14,
    fontWeight: "500",
    color: BRAND_DARK,
    marginBottom: 6,
  },

  input: {
    borderWidth: 1,
    borderColor: `${BRAND_GOLD}4D`,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: BRAND_DARK,
    backgroundColor: "#fafafa",
  },

  errorBox: {
    backgroundColor: "#fee2e2",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },

  errorText: {
    color: "#dc2626",
    fontSize: 14,
  },

  button: {
    backgroundColor: BRAND_ORANGE,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 8,
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },

  registerText: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
    marginTop: 16,
  },

  registerLink: {
    color: BRAND_ORANGE,
    fontWeight: "600",
  },
});