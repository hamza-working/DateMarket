import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cairo";
import "@fontsource-variable/fraunces";
import "./globals.css";
import { CartProvider } from "@/components/store/cart-context";
import { ToastProvider } from "@/components/ui/toast";
import { JsonLd } from "@/components/seo/json-ld";
import { localeDirections } from "@/i18n/config";
import { getLocale } from "@/i18n/get-locale";
import { APP_URL, SITE } from "@/lib/site-config";

export const metadata: Metadata = {
  title: {
    default: "DateMarket — تمور مغربية أصيلة",
    template: "%s | DateMarket",
  },
  description: "تمور مغربية مختارة بعناية، بجودة عالية تصل إلى باب منزلك.",
  metadataBase: new URL(APP_URL),
  applicationName: "DateMarket",
  openGraph: {
    type: "website",
    siteName: "DateMarket",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#4f2f1b",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: APP_URL,
    logo: `${APP_URL}/icon.svg`,
    email: SITE.email,
    telephone: SITE.phone.href,
    address: { "@type": "PostalAddress", addressLocality: "Casablanca", addressCountry: "MA" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: SITE.phone.href,
      email: SITE.email,
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    url: APP_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${APP_URL}/shop?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang={locale} dir={localeDirections[locale]} className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-ivory font-sans text-stone-900">
        <JsonLd data={organization} />
        <JsonLd data={website} />
        <ToastProvider>
          <CartProvider>{children}</CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
