// app/(auth)/login.tsx
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Image,
  Dimensions,
} from "react-native";

// Screen height used to calculate proportional spacing
const { height: SCREEN_HEIGHT } = Dimensions.get("window");
import i18n from "@/constants/i18n";

const BRAND_ORANGE = "#e67e22";
const BRAND_GOLD = "#d4b896";
const BRAND_DARK = "#2b2b2b";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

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
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Top: logo ────────────────────────────── */}
        <View style={styles.topSection}>
          <Image
            source={require("@/assets/images/logo-b.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* ── Middle: tagline ───────────────────────── */}
        <View style={styles.middleSection}>
          <Text style={styles.tagline}>{i18n.t("auth.tagline")}</Text>
        </View>

        {/* ── Bottom: form ──────────────────────────── */}
        <View style={styles.form}>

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

          <Text style={styles.label}>{i18n.t("auth.password")}</Text>
          <TextInput
            style={styles.input}
            placeholder="Inserisci la tua password"
            placeholderTextColor="#9ca3af"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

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
    backgroundColor: "#ffffff",
  },

  scroll: {
    flexGrow: 1,
  },

  // Logo in alto con spazio generoso
  topSection: {
    alignItems: "center",
    paddingTop: 64,
    paddingBottom: 16,
  },

  logo: {
    height: 56,
    width: 180,
  },

  // Tagline spostata di circa un terzo di schermo verso il basso
  middleSection: {
    alignItems: "center",
    paddingHorizontal: 40,
    paddingTop: SCREEN_HEIGHT * 0.12,   // 12% dell'altezza schermo
    paddingBottom: SCREEN_HEIGHT * 0.04,
  },

  tagline: {
    fontSize: 18,
    color: "#d4b896",   // oro come da richiesta
    textAlign: "center",
    lineHeight: 26,
    fontWeight: "500",
    fontStyle: "italic",
  },

  // Form nella parte inferiore con margini laterali e spazio dal bordo
  form: {
    paddingHorizontal: 24,
    paddingBottom: 48,
  },

  label: {
    fontSize: 14,
    fontWeight: "500",
    color: BRAND_DARK,
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: `${BRAND_GOLD}99`,
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: BRAND_DARK,
    backgroundColor: "#fafafa",
    marginBottom: 16,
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
    marginTop: 4,
    marginBottom: 8,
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