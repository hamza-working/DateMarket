import { getDictionary } from "@/i18n/get-dictionary";
import { getLocale } from "@/i18n/get-locale";
import { AnnouncementBar } from "./announcement-bar";
import { Header } from "./header";
import { Footer } from "./footer";

export async function SiteChrome({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-[60] rounded-full bg-brand-900 px-5 py-3 text-sm font-medium text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {dict.nav.skipToContent}
      </a>
      <AnnouncementBar dict={dict} locale={locale} />
      <Header locale={locale} dict={dict} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer dict={dict} locale={locale} />
    </>
  );
}
