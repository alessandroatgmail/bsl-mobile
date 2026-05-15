// constants/i18n.ts
// Translations for IT and EN using i18n-js + expo-localization.
// Add new keys here as the app grows.

import { I18n } from "i18n-js";
import { getLocales } from "expo-localization";

const translations = {
  it: {
    // Tab bar
    tabs: {
      home: "Home",
      calendar: "Calendario",
      myEvents: "I miei eventi",
      profile: "Profilo",
    },

    // Auth
    auth: {
      login: "Accedi",
      logout: "Esci",
      email: "Email",
      password: "Password",
      loginError: "Email o password non corretti.",
      connectionError: "Errore di connessione. Riprova.",
      noAccount: "Non hai un account?",
      register: "Registrati qui",

    },

    // Home
    home: {
      title: "Eventi in evidenza",
      noEvents: "Nessun evento disponibile.",
    },

    // Calendar
    calendar: {
      title: "Calendario",
    },

    // My Events
    myEvents: {
      title: "I miei eventi",
      noEvents: "Non sei iscritto a nessun evento.",
    },

    // Profile
    profile: {
      title: "Profilo",
      language: "Lingua",
    },

    // Common
    common: {
      loading: "Caricamento...",
      error: "Qualcosa è andato storto.",
      retry: "Riprova",
    },
  },

  en: {
    // Tab bar
    tabs: {
      home: "Home",
      calendar: "Calendar",
      myEvents: "My Events",
      profile: "Profile",
    },

    // Auth
    auth: {
      login: "Login",
      logout: "Logout",
      email: "Email",
      password: "Password",
      loginError: "Invalid email or password.",
      connectionError: "Connection error. Please try again.",

      noAccount: "Don't have an account?",
      register: "Register here",
    },

    // Home
    home: {
      title: "Featured Events",
      noEvents: "No events available.",
    },

    // Calendar
    calendar: {
      title: "Calendar",
    },

    // My Events
    myEvents: {
      title: "My Events",
      noEvents: "You are not registered for any events.",
    },

    // Profile
    profile: {
      title: "Profile",
      language: "Language",
    },

    // Common
    common: {
      loading: "Loading...",
      error: "Something went wrong.",
      retry: "Retry",
    },
  },
};

// Initialize i18n with device locale
const i18n = new I18n(translations);

// Use device language, fall back to English if not supported
const deviceLocale = getLocales()[0]?.languageCode ?? "en";
i18n.locale = ["it", "en"].includes(deviceLocale) ? deviceLocale : "en";

// Return the key itself if translation is missing (easier to debug)
i18n.enableFallback = true;
i18n.defaultLocale = "en";

export default i18n;