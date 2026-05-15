// constants/i18n.ts
// Translations for IT and EN using i18n-js + expo-localization.
// Add new keys here as the app grows.

import { I18n } from "i18n-js";
import { getLocales } from "expo-localization";

const translations = {
  it: {
    // register
    register: {
          title: "Registrazione",
          subtitle: "Compila il modulo per creare il tuo account",
          submit: "Registrati",
          alreadyHaveAccount: "Hai già un account?",
          successTitle: "Registrazione Inviata!",
          successMessage: "La tua richiesta è stata ricevuta. Il tuo account è in attesa di approvazione.",
          redirecting: "Reindirizzamento al login...",
          acsiInfo: "Ti verrà richiesto il tesseramento ACSI dopo un mese o prima di partecipare a una lezione.",
          sections: {
            personal: "Informazioni Personali",
            address: "Indirizzo",
            account: "Dettagli Account",
            acsi: "Tesseramento ACSI",
            terms: "Termini e Condizioni",
          },
          fields: {
            name: "Nome", surname: "Cognome", placeOfBirth: "Luogo di Nascita",
            dateOfBirth: "Data di Nascita", fiscalCode: "Codice Fiscale / N.I.",
            phone: "Telefono", street: "Via", postcode: "CAP", city: "Città",
            country: "Paese", confirmPassword: "Conferma Password",
            isAcsiMember: "Sono già un tesserato ACSI",
            acsiNumber: "Numero Tessera ACSI", acsiExpirationDate: "Data Scadenza Tessera",
            termsAccepted: "Accetto i termini e condizioni e la privacy policy",
            marketingConsent: "Acconsento a ricevere comunicazioni di marketing",
          },
          placeholders: { city: "Cerca città...", autoFilled: "Auto-compilato dalla città" },
          errors: {
            nameRequired: "Nome richiesto", surnameRequired: "Cognome richiesto",
            emailRequired: "Email richiesta", emailInvalid: "Email non valida",
            phoneRequired: "Telefono richiesto", passwordRequired: "Password richiesta",
            passwordShort: "Minimo 8 caratteri", passwordMismatch: "Le password non corrispondono",
            streetRequired: "Indirizzo richiesto", postcodeRequired: "CAP richiesto",
            cityRequired: "Città richiesta", placeOfBirthRequired: "Luogo di nascita richiesto",
            dateOfBirthRequired: "Data di nascita richiesta", fiscalCodeRequired: "Codice fiscale richiesto",
            acsiNumberRequired: "Numero ACSI richiesto", acsiDateRequired: "Data scadenza richiesta",
            termsRequired: "Devi accettare i termini e condizioni",
          },
    },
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
      tagline: "Collegati alla comunità di ballerini più grande del Veneto",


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
    // Register:
    register: {
      title: "Registration",
      subtitle: "Fill out the form to create your account",
      submit: "Register",
      alreadyHaveAccount: "Already have an account?",
      successTitle: "Registration Submitted!",
      successMessage: "Your request has been received. Your account is pending admin approval.",
      redirecting: "Redirecting to login...",
      acsiInfo: "You will be required to request ACSI membership after one month or before joining an actual class/event.",
      sections: {
        personal: "Personal Information",
        address: "Address",
        account: "Account Details",
        acsi: "ACSI Membership",
        terms: "Terms and Conditions",
      },
      fields: {
        name: "Name", surname: "Surname", placeOfBirth: "Place of Birth",
        dateOfBirth: "Date of Birth", fiscalCode: "Fiscal Code / N.I.",
        phone: "Phone", street: "Street", postcode: "Postcode", city: "City",
        country: "Country", confirmPassword: "Confirm Password",
        isAcsiMember: "I am already an ACSI member",
        acsiNumber: "ACSI Membership Number", acsiExpirationDate: "Membership Expiration Date",
        termsAccepted: "I accept the terms and conditions and privacy policy",
        marketingConsent: "I consent to receive marketing communications and newsletters",
      },
      placeholders: { city: "Search city...", autoFilled: "Auto-filled from city" },
      errors: {
        nameRequired: "Name required", surnameRequired: "Surname required",
        emailRequired: "Email required", emailInvalid: "Invalid email",
        phoneRequired: "Phone required", passwordRequired: "Password required",
        passwordShort: "Minimum 8 characters", passwordMismatch: "Passwords do not match",
        streetRequired: "Street address required", postcodeRequired: "Postcode required",
        cityRequired: "City required", placeOfBirthRequired: "Place of birth required",
        dateOfBirthRequired: "Date of birth required", fiscalCodeRequired: "Fiscal code required",
        acsiNumberRequired: "ACSI number required", acsiDateRequired: "Expiration date required",
        termsRequired: "You must accept the terms and conditions",
      },
    },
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
      tagline: "Connect with the largest swing dance community in Veneto",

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