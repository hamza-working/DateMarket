import Link from "next/link";
import { ChevronDown, Search, ShoppingCart, User } from "lucide-react";
import { getCurrentUser } from "@/lib/auth/session";
import { getCategories } from "@/lib/services/product-service";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { LocaleSwitcher } from "./locale-switcher";
import { MobileMenu } from "./mobile-menu";
import { CartIndicator } from "@/components/store/cart-indicator";
import { LogoutButton } from "@/components/auth/logout-button";
import { LogoMark, Wordmark } from "@/components/brand/logo";

const navLink =
  "text-sm font-medium text-stone-700 transition-colors hover:text-brand-800";

function SearchForm({ id, dict, className }: { id: string; dict: Dictionary; className?: string }) {
  return (
    <form action="/shop" role="search" className={className}>
      <label htmlFor={id} className="sr-only">
        {dict.nav.search}
      </label>
      <input
        id={id}
        name="q"
        type="search"
        placeholder={dict.nav.searchPlaceholder}
        className="h-10 w-full rounded-full border border-brand-200 bg-white ps-4 pe-11 text-sm text-stone-900 placeholder:text-stone-400"
      />
      <button
        type="submit"
        aria-label={dict.nav.search}
        className="absolute end-1 top-1 flex h-8 w-8 items-center justify-center rounded-full text-brand-800 hover:bg-brand-100"
      >
        <Search className="h-4 w-4" aria-hidden="true" />
      </button>
    </form>
  );
}

export async function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [user, categories] = await Promise.all([getCurrentUser(), getCategories()]);
  const accountHref = user ? (user.role === "ADMIN" ? "/admin" : "/account") : "/login";
  const accountLabel = user ? (user.role === "ADMIN" ? dict.nav.admin : dict.nav.account) : dict.nav.login;

  const links = [
    { href: "/", label: dict.nav.home },
    { href: "/shop", label: dict.nav.shop },
  ];
  const secondary = [
    { href: "/about", label: dict.nav.about },
    { href: "/contact", label: dict.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-brand-100 bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label={dict.nav.brandAlt} className="flex min-w-0 items-center gap-2">
          <LogoMark />
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label={dict.nav.mainNavigation}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={navLink}>
              {l.label}
            </Link>
          ))}
          {categories.length > 0 && (
            <div className="group relative">
              <Link href="/shop" className={`${navLink} flex items-center gap-1`}>
                {dict.nav.categories}
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </Link>
              <div className="invisible absolute start-0 top-full z-50 w-60 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <ul className="rounded-2xl border border-brand-100 bg-white p-2 shadow-lift">
                  {categories.map((c) => (
                    <li key={c.id}>
                      <Link
                        href={`/categories/${c.slug}`}
                        className="block rounded-xl px-3 py-2 text-sm text-stone-700 hover:bg-brand-50 hover:text-brand-800"
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          {secondary.map((l) => (
            <Link key={l.href} href={l.href} className={navLink}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <SearchForm id="header-search" dict={dict} className="relative hidden w-52 xl:block" />
          <div className="hidden sm:block">
            <LocaleSwitcher current={locale} label={dict.nav.language} />
          </div>
          <Link
            href="/cart"
            aria-label={dict.nav.cart}
            className="relative rounded-full p-2 text-brand-900 hover:bg-brand-100"
          >
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
            <CartIndicator />
          </Link>
          <div className="hidden items-center gap-2 sm:flex">
            <Link
              href={accountHref}
              className="flex items-center gap-2 rounded-full bg-brand-800 px-4 py-2 text-sm font-medium text-white hover:bg-brand-900"
            >
              <User className="h-4 w-4" aria-hidden="true" />
              {accountLabel}
            </Link>
            {user && <LogoutButton />}
          </div>

          <MobileMenu openLabel={dict.nav.menu} closeLabel={dict.nav.closeMenu}>
            <SearchForm id="mobile-search" dict={dict} className="relative mb-6" />
            <nav aria-label={dict.nav.mainNavigation}>
              <ul className="space-y-1 text-lg font-medium text-brand-900">
                {[...links, ...secondary].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block rounded-xl px-3 py-3 hover:bg-brand-50">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {categories.length > 0 && (
                <>
                  <p className="mt-6 px-3 text-xs font-semibold uppercase tracking-wide text-stone-500">
                    {dict.nav.categories}
                  </p>
                  <ul className="mt-2 space-y-1">
                    {categories.map((c) => (
                      <li key={c.id}>
                        <Link
                          href={`/categories/${c.slug}`}
                          className="block rounded-xl px-3 py-2.5 text-base text-stone-700 hover:bg-brand-50"
                        >
                          {c.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </nav>
            <div className="mt-auto flex flex-col gap-3 border-t border-brand-100 pt-5">
              <div className="flex items-center justify-between rounded-xl bg-brand-50 px-4 py-2.5 text-sm text-stone-700">
                <span>{dict.nav.language}</span>
                <LocaleSwitcher current={locale} label={dict.nav.language} />
              </div>
              <Link
                href={accountHref}
                className="flex items-center justify-center gap-2 rounded-full bg-brand-800 px-4 py-3 text-sm font-medium text-white"
              >
                <User className="h-4 w-4" aria-hidden="true" />
                {accountLabel}
              </Link>
              {user && <LogoutButton />}
            </div>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
