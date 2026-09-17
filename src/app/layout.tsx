import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import { CartProvider } from "@/components/store/cart-context";
import { ToastProvider } from "@/components/ui/toast";
import { defaultLocale, localeDirections, locales, type Locale, LOCALE_COOKIE } from "@/i18n/config";

// ملاحظة: تم تفادي next/font/google هنا لأن بيئة الـ sandbox الحالية لا تصل لشبكة
// Google Fonts أثناء البناء. في بيئة إنتاج حقيقية بشبكة مفتوحة يمكن استبدال هذا
// بـ next/font/google (Geist, Cairo, إلخ) بدون أي تغيير آخر في البنية.

export const metadata: Metadata = {
  title: {
    default: "DateMarket — تمور مغربية أصيلة",
    template: "%s | DateMarket",
  },
  description: "تمور مغربية مختارة بعناية، بجودة عالية تصل إلى باب منزلك.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  openGraph: {
    type: "website",
    siteName: "DateMarket",
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const cookieLocale = cookieStore.get(LOCALE_COOKIE)?.value;
  const locale: Locale = locales.includes(cookieLocale as Locale)
    ? (cookieLocale as Locale)
    : defaultLocale;

  return (
    <html lang={locale} dir={localeDirections[locale]} className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-white font-sans text-stone-900">
        <ToastProvider>
          <CartProvider>{children}</CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
