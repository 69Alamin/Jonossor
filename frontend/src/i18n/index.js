import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./en.json";
import bn from "./bn.json";
import { read } from "../utils/storage";
i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, bn: { translation: bn } },
  lng: read("lang") === "en" ? "en" : "bn",
  fallbackLng: "en",
  keySeparator: false,
  interpolation: { escapeValue: false, prefix: "{", suffix: "}" },
});
document.documentElement.lang = i18n.language;
export default i18n;
