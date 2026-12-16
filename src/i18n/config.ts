export const locales = ["ar", "fr", "en"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "ar";

export const localeDirections: Record<Locale, "rtl" | "ltr"> = {
  ar: "rtl",
  fr: "ltr",
  en: "ltr",
};

export const localeNames: Record<Locale, string> = {
  ar: "العربية",
  fr: "Français",
  en: "English",
};

export const LOCALE_COOKIE = "datemarket_locale";


/** Locale tags used by Intl (currency/number/date formatting). */
export const intlLocales: Record<Locale, string> = {
  ar: "ar-MA",
  fr: "fr-MA",
  en: "en-MA",
};
