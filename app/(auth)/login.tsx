// app/(auth)/login.tsx
import { useRouter } from "expo-router";
import { useState } from "react";
import { authService } from "@/services/authService";
import { ApiError } from "@/services/api";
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
} from "react-native";
import i18n from "@/constants/i18n";
import {
  authStyles,
  BRAND_ORANGE,
  BRAND_GOLD,
  BRAND_DARK,
  SCREEN_HEIGHT,
} from "@/styles/auth.styles";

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
      await authService.login({ email, password });
      // Redirect directly here after successful login
      router.replace("/(tabs)");
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) {
        setError(i18n.t("auth.loginError"));
      } else {
        setError(i18n.t("auth.connectionError"));
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={authStyles.root}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={authStyles.scroll}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Top: logo ────────────────────────────── */}
        <View style={styles.topSection}>
          <Image
            source={require("@/assets/images/logo-b.png")}
            style={authStyles.logo}
            resizeMode="contain"
          />
        </View>

        {/* ── Middle: tagline ───────────────────────── */}
        <View style={styles.middleSection}>
          <Text style={styles.tagline}>{i18n.t("auth.tagline")}</Text>
        </View>

        {/* ── Bottom: form ──────────────────────────── */}
        <View style={authStyles.form}>

          <Text style={authStyles.label}>{i18n.t("auth.email")}</Text>
          <TextInput
            style={authStyles.input}
            placeholder="tua@email.com"
            placeholderTextColor="#9ca3af"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
            autoCorrect={false}
          />

          <Text style={authStyles.label}>{i18n.t("auth.password")}</Text>
          <TextInput
            style={authStyles.input}
            placeholder="Inserisci la tua password"
            placeholderTextColor="#9ca3af"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {error ? (
            <View style={authStyles.errorBox}>
              <Text style={authStyles.errorText}>{error}</Text>
            </View>
          ) : null}

          <TouchableOpacity
            style={[authStyles.button, isLoading && authStyles.buttonDisabled]}
            onPress={handleSubmit}
            disabled={isLoading}
            activeOpacity={0.8}
          >
            {isLoading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={authStyles.buttonText}>{i18n.t("auth.login")}</Text>
            )}
          </TouchableOpacity>

          <Text style={authStyles.linkText}>
            {i18n.t("auth.noAccount")}{" "}
            <Text
              style={authStyles.linkHighlight}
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

// Only login-specific styles — everything shared lives in auth.styles.ts
const styles = StyleSheet.create({
  topSection: {
    alignItems: "center",
    paddingTop: 64,
    paddingBottom: 16,
  },

  middleSection: {
    alignItems: "center",
    paddingHorizontal: 40,
    paddingTop: SCREEN_HEIGHT * 0.12,
    paddingBottom: SCREEN_HEIGHT * 0.04,
  },

  tagline: {
    fontSize: 18,
    color: BRAND_GOLD,
    textAlign: "center",
    lineHeight: 26,
    fontWeight: "500",
    fontStyle: "italic",
  },
});