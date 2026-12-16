"use client";

import { useTransition } from "react";
import { Globe } from "lucide-react";
import { locales, localeNames, type Locale } from "@/i18n/config";
import { setLocaleAction } from "@/i18n/set-locale-action";

export function LocaleSwitcher({ current, label }: { current: Locale; label: string }) {
  const [isPending, startTransition] = useTransition();

  return (
    <div className="relative inline-flex items-center gap-1">
      <Globe className="h-4 w-4 text-stone-500" aria-hidden="true" />
      <select
        aria-label={label}
        className="cursor-pointer bg-transparent text-sm text-stone-700 disabled:opacity-50"
        value={current}
        disabled={isPending}
        onChange={(e) => {
          const next = e.target.value;
          startTransition(() => {
            setLocaleAction(next);
          });
        }}
      >
        {locales.map((l) => (
          <option key={l} value={l}>
            {localeNames[l]}
          </option>
        ))}
      </select>
    </div>
  );
}
