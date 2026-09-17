import Link from "next/link";
import { ShoppingCart, User, Menu } from "lucide-react";
import { getCurrentUser } from "@/lib/auth/session";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { LocaleSwitcher } from "./locale-switcher";
import { CartIndicator } from "@/components/store/cart-indicator";
import { LogoutButton } from "@/components/auth/logout-button";

export async function Header({ locale }: { locale: Locale }) {
  const [user, dict] = await Promise.all([getCurrentUser(), getDictionary(locale)]);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-xl font-semibold text-amber-800">
          <span aria-hidden>🌴</span> DateMarket
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="التنقل الرئيسي">
          <Link href="/" className="text-sm font-medium text-stone-700 hover:text-amber-800">
            {dict.nav.home}
          </Link>
          <Link href="/shop" className="text-sm font-medium text-stone-700 hover:text-amber-800">
            {dict.nav.shop}
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <LocaleSwitcher current={locale} />
          <Link
            href="/cart"
            aria-label={dict.nav.cart}
            className="relative rounded-full p-2 text-stone-700 hover:bg-stone-100"
            >
              <ShoppingCart className="h-5 w-5" />
              <CartIndicator />
            </Link>
            {user ? (
    <div className="hidden items-center gap-3 sm:flex">
      <Link
        href={user.role === "ADMIN" ? "/admin" : "/account"}
        className="flex items-center gap-2 rounded-full bg-stone-100 px-4 py-2 text-sm font-medium text-stone-800 hover:bg-stone-200"
      >
        <User className="h-4 w-4" />
        {user.role === "ADMIN" ? dict.nav.admin : dict.nav.account}
      </Link>
      <LogoutButton />
    </div>
  ) : (
              <Link
                href="/login"
                className="hidden rounded-full bg-amber-700 px-4 py-2 text-sm font-medium text-white hover:bg-amber-800 sm:flex"
              >
                {dict.nav.login}
              </Link>
            )}
          <button className="rounded-full p-2 text-stone-700 hover:bg-stone-100 md:hidden" aria-label="القائمة">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
