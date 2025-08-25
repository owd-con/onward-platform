import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import Backend from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(Backend) // load file JSON
  .use(LanguageDetector) // deteksi bahasa (browser/localStorage)
  .use(initReactI18next)
  .init({
    fallbackLng: "en", // default kalau bahasa tidak ditemukan
    debug: true,
    interpolation: {
      escapeValue: false, // React sudah auto escape
    },
    ns: ["home", "about", "connect", "faq", "privacy"], // daftar namespace
    defaultNS: "home", // default namespace
  });

export default i18n;
