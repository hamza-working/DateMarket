import { cn } from "@/lib/utils/cn";
import type { Variety } from "./varieties";

interface VarietyCardProps {
  variety: Variety;
  locale: "ar" | "fr" | "en";
  imported?: boolean;
  badge: string;
  originLabel: string;
  alsoWritten: string;
  countries: Record<string, string>;
}

export function VarietyCard({
  variety,
  locale,
  imported,
  badge,
  originLabel,
  alsoWritten,
  countries,
}: VarietyCardProps) {
  const arabicFirst = locale === "ar";
  const primary = arabicFirst ? variety.arabic : variety.latin;
  const secondary = arabicFirst ? variety.latin : variety.arabic;
  const also = arabicFirst ? variety.alsoLatin : variety.alsoArabic;
  const origin = variety.origins
    .map((code) => countries[code] ?? code)
    .join(" · ");

  return (
    <li className="flex flex-col rounded-2xl border border-brand-200 bg-ivory p-5 shadow-soft">
      <span
        className={cn(
          "mb-4 w-fit rounded-full px-3 py-1 text-xs font-semibold",
          imported ? "bg-gold-300/40 text-brand-800" : "bg-palm-700 text-ivory",
        )}
      >
        {badge}
      </span>
      <p
        className="font-display text-2xl font-semibold text-brand-900"
        lang={arabicFirst ? "ar" : undefined}
      >
        {primary}
      </p>
      <p
        className="mt-1 text-sm text-stone-600"
        lang={arabicFirst ? "en" : "ar"}
      >
        {secondary}
      </p>
      {also && (
        <p className="mt-1 text-xs text-stone-500">
          {alsoWritten}: <span lang={arabicFirst ? "en" : "ar"}>{also}</span>
        </p>
      )}
      <p className="mt-4 border-t border-brand-100 pt-3 text-sm text-stone-700">
        <span className="font-medium">{originLabel}:</span> {origin}
      </p>
    </li>
  );
}
