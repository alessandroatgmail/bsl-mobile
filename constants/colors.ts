// constants/colors.ts
// Central color palette for light and dark themes.
// Use these everywhere instead of hardcoded hex values.

export const Colors = {
  light: {
    // Backgrounds
    background: "#ffffff",
    surface: "#f5f5f5",       // cards, inputs

    // Text
    text: "#111827",
    textSecondary: "#6b7280",

    // Brand
    primary: "#6200ee",
    primaryForeground: "#ffffff",

    // UI
    border: "#e5e7eb",
    icon: "#6b7280",
    iconActive: "#6200ee",

    // Top bar — always black regardless of theme
    topBar: "#000000",
    topBarText: "#ffffff",

    // Status
    error: "#dc2626",
    success: "#16a34a",
  },

  dark: {
    // Backgrounds
    background: "#111827",
    surface: "#1f2937",

    // Text
    text: "#f9fafb",
    textSecondary: "#9ca3af",

    // Brand
    primary: "#a855f7",
    primaryForeground: "#ffffff",

    // UI
    border: "#374151",
    icon: "#9ca3af",
    iconActive: "#a855f7",

    // Top bar — always black regardless of theme
    topBar: "#000000",
    topBarText: "#ffffff",

    // Status
    error: "#f87171",
    success: "#4ade80",
  },
} as const;

// Utility type to get all color keys
export type ColorScheme = keyof typeof Colors;
export type ThemeColors = typeof Colors.light;