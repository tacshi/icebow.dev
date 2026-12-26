import en from "../../locales/en.json";
import zhHans from "../../locales/zh-Hans.json";
import zhHant from "../../locales/zh-Hant.json";
import ja from "../../locales/ja.json";
import ko from "../../locales/ko.json";
import fr from "../../locales/fr.json";
import es from "../../locales/es.json";

export const languages = {
  en: "English",
  "zh-Hans": "简体中文",
  "zh-Hant": "繁體中文",
  ja: "日本語",
  ko: "한국어",
  fr: "Français",
  es: "Español",
};

export type Locale = keyof typeof languages;
export type Messages = typeof en;
export const catalogs: Record<Locale, Messages> = {
  en, "zh-Hans": zhHans, "zh-Hant": zhHant, ja, ko, fr, es,
};
