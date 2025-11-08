"use client";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import fr from "./locales/fr.json";
import en from "./locales/en.json";
import es from "./locales/es.json";

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      fr: { translation: fr },
      en: { translation: en },
      es: { translation: es },
    },
    lng: "fr",                // pas de localStorage ici
    fallbackLng: "fr",
    interpolation: { escapeValue: false },
    returnNull: false,
  });
}

// appelable côté client après mount
export function syncLanguageFromStorage() {
  if (typeof window !== "undefined") {
    const lang = localStorage.getItem("lang") || "fr";
    if (i18n.language !== lang) i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
  }
}

export default i18n;
