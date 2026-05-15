// styles/auth.styles.ts
// Shared styles for login and register screens.
// Import and spread these into screen-specific StyleSheet.create() calls.

import { StyleSheet, Dimensions } from "react-native";

export const BRAND_ORANGE = "#e67e22";
export const BRAND_GOLD = "#d4b896";
export const BRAND_DARK = "#2b2b2b";

export const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export const authStyles = StyleSheet.create({

  // ── Layout ─────────────────────────────────────
  root: {
    flex: 1,
    backgroundColor: "#ffffff",
  },

  scroll: {
    flexGrow: 1,
  },

  // ── Header (logo + title area) ─────────────────
  header: {
    alignItems: "center",
    paddingHorizontal: 24,
  },

  logo: {
    height: 56,
    width: 180,
    marginBottom: 16,
  },

  // ── Form container ─────────────────────────────
  form: {
    paddingHorizontal: 24,
    paddingBottom: 48,
  },

  // ── Field ──────────────────────────────────────
  fieldWrapper: {
    marginBottom: 16,
  },

  label: {
    fontSize: 14,
    fontWeight: "500",
    color: BRAND_DARK,
    marginBottom: 6,
  },

  required: {
    color: "#dc2626",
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
  },

  inputError: {
    borderColor: "#dc2626",
  },

  inputReadOnly: {
    backgroundColor: "#f3f4f6",
    color: "#9ca3af",
  },

  errorText: {
    fontSize: 12,
    color: "#dc2626",
    marginTop: 4,
  },

  // ── Submit button ──────────────────────────────
  button: {
    backgroundColor: BRAND_ORANGE,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 8,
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

  // ── Error box (form-level) ─────────────────────
  errorBox: {
    backgroundColor: "#fee2e2",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },

  // ── Bottom link (login ↔ register) ─────────────
  linkText: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
    marginTop: 16,
  },

  linkHighlight: {
    color: BRAND_ORANGE,
    fontWeight: "600",
  },
});