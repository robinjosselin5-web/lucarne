import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import fr from "./locales/fr.json";
import { defaultLang, languages } from "./routes/paths";

i18n.use(initReactI18next).init({
  resources: { fr, en },
  lng: defaultLang,
  fallbackLng: defaultLang,
  supportedLngs: [...languages],
  defaultNS: "common",
  interpolation: { escapeValue: false },
});

export default i18n;
