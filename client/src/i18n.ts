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
  saveMissing: import.meta.env.DEV,
  saveMissingTo: "current",
  missingKeyHandler: (lngs, ns, key) => {
    console.warn(`[i18n] clé manquante : ${lngs.join(",")} ${ns}:${key}`);
  },
});

export default i18n;
