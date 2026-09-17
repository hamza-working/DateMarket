import { CURRENCY } from "@/lib/constants";

type MoneyValue = number | string | { toString(): string };

/** يحوّل Decimal/string/number القادمة من Prisma إلى رقم JS آمن للحسابات. */
export function toNumber(value: MoneyValue): number {
  return typeof value === "number" ? value : parseFloat(value.toString());
}

export function formatMoney(value: MoneyValue, locale = "ar-MA"): string {
  const amount = toNumber(value);
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: CURRENCY,
    maximumFractionDigits: 2,
  }).format(amount);
}