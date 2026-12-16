/**
 * Business information shown across the storefront.
 *
 * Everything here is data the store owner controls. Nothing is invented:
 * - contact details come from the existing footer;
 * - social links render ONLY when the matching env variable is set;
 * - testimonials render ONLY when real entries are added to `testimonials`.
 */
export const SITE = {
  name: "DateMarket",
  city: { ar: "الدار البيضاء، المغرب", fr: "Casablanca, Maroc", en: "Casablanca, Morocco" },
  phone: { href: "+212637564040", display: "+212 637 564 040" },
  email: "datemarket@support.ma",
  social: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
  },
  /** Real customer reviews only. Leave empty until genuine reviews exist. */
  testimonials: [] as { quote: string; author: string }[],
} as const;

export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

/** Pages rendered by the shared informational page template. */
export const INFO_PAGES = ["about", "contact", "shipping", "returns", "privacy", "terms"] as const;
export type InfoPage = (typeof INFO_PAGES)[number];
