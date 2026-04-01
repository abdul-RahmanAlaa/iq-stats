import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enTranslations from "./locales/en.json";
import arTranslations from "./locales/ar.json";

// Language resources
const resources = {
  en: { translation: enTranslations },
  ar: { translation: arTranslations },
};

// Language to direction mapping
export const getLangDirection = (lang: string): "ltr" | "rtl" => {
  return lang === "ar" ? "rtl" : "ltr";
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false, // React already escapes values
  },
});

// Set initial direction
const initialDir = getLangDirection(i18n.language);
document.documentElement.dir = initialDir;
document.documentElement.lang = i18n.language;

// Handle direction changes
i18n.on("languageChanged", (lng) => {
  const direction = getLangDirection(lng);
  document.documentElement.dir = direction;
  document.documentElement.lang = lng;
});

export default i18n;
