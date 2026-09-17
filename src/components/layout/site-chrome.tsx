import { cookies } from "next/headers";
import { Header } from "./header";
import { Footer } from "./footer";
import { defaultLocale, locales, type Locale, LOCALE_COOKIE } from "@/i18n/config";

export async function SiteChrome({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get(LOCALE_COOKIE)?.value;
  const locale: Locale = locales.includes(cookieLocale as Locale)
    ? (cookieLocale as Locale)
    : defaultLocale;

  return (
    <>
      <Header locale={locale} />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
