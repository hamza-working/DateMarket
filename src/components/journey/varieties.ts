/**
 * Variety names are proper nouns: they are NOT translated, so every language
 * shows the same Latin + Arabic spelling. Only the origin country is localised
 * (through the `journey.countries` dictionary keys).
 */
export type CountryCode = "MA" | "DZ" | "TN" | "SA" | "IR" | "IQ";

export interface Variety {
  id: string;
  latin: string;
  arabic: string;
  /** Alternative spelling shown as a small secondary line. */
  alsoLatin?: string;
  alsoArabic?: string;
  origins: readonly CountryCode[];
}

export const MOROCCAN_VARIETIES: readonly Variety[] = [
  { id: "majhoul", latin: "Majhoul", arabic: "المجهول", origins: ["MA"] },
  { id: "boufeggous", latin: "Boufeggous", arabic: "بوفكوس", alsoLatin: "Boufgous", alsoArabic: "الفقوس", origins: ["MA"] },
  { id: "bouskri", latin: "Bouskri", arabic: "بوسكري", origins: ["MA"] },
  { id: "jihel", latin: "Jihel", arabic: "جيهل", origins: ["MA"] },
  { id: "aziza-bouzid", latin: "Aziza Bouzid", arabic: "عزيزة بوزيد", origins: ["MA"] },
  { id: "bouittob", latin: "Bouittob", arabic: "بويطيب", origins: ["MA"] },
];

/** Origins are the commonly documented countries of origin. The owner should confirm them before launch. */
export const INTERNATIONAL_VARIETIES: readonly Variety[] = [
  { id: "deglet-nour", latin: "Deglet Nour", arabic: "دقلة النور", origins: ["DZ", "TN"] },
  { id: "sukkari", latin: "Sukkari", arabic: "سكري", origins: ["SA"] },
  { id: "ajwa", latin: "Ajwa", arabic: "عجوة", origins: ["SA"] },
  { id: "mazafati", latin: "Mazafati", arabic: "مظافاتي", origins: ["IR"] },
  { id: "barhi", latin: "Barhi", arabic: "برحي", origins: ["IQ"] },
  { id: "zahidi", latin: "Zahidi", arabic: "زاهدي", origins: ["IQ"] },
  { id: "khalas", latin: "Khalas", arabic: "خلاص", origins: ["SA"] },
];
