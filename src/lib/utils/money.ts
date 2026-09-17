import { CURRENCY } from "@/lib/constants";

/** يحوّل Decimal/string/number القادمة من Prisma إلى رقم JS آمن للحسابات. */
export function toNumber(value: number | string | { toString(): string }): number {
  return typeof value === "number" ? value : parseFloat(value.toString());
}

export function formatMoney(value: number | string, locale = "ar-MA"): string {
  const amount = typeof value === "string" ? parseFloat(value) : value;
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: CURRENCY,
    maximumFractionDigits: 2,
  }).format(amount);
}
