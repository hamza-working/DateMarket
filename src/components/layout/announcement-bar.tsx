import { Truck, Banknote } from "lucide-react";
import { FREE_DELIVERY_THRESHOLD } from "@/lib/constants";
import { formatMoney } from "@/lib/utils/money";
import { intlLocales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

/** Only states facts the checkout actually enforces (see lib/constants.ts). */
export function AnnouncementBar({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const amount = formatMoney(FREE_DELIVERY_THRESHOLD, intlLocales[locale]);
  return (
    <div className="bg-brand-900 text-brand-50">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-x-6 gap-y-1 px-4 py-2 text-xs sm:text-sm">
        <p className="flex items-center gap-2">
          <Truck className="h-4 w-4 text-gold-300" aria-hidden="true" />
          {dict.announcement.freeDelivery.replace("{amount}", amount)}
        </p>
        <p className="hidden items-center gap-2 sm:flex">
          <Banknote className="h-4 w-4 text-gold-300" aria-hidden="true" />
          {dict.announcement.cod}
        </p>
      </div>
    </div>
  );
}
