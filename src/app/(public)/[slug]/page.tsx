import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ContentPage } from "@/components/layout/content-page";
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from "@/lib/constants";
import { INFO_PAGES, type InfoPage } from "@/lib/site-config";
import { formatMoney } from "@/lib/utils/money";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocale } from "@/i18n/get-locale";
import { intlLocales } from "@/i18n/config";

type Props = { params: Promise<{ slug: string }> };

function isInfoPage(slug: string): slug is InfoPage {
  return (INFO_PAGES as readonly string[]).includes(slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isInfoPage(slug)) return {};
  const dict = await getDictionary(await getLocale());
  const page = dict.pages[slug];
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/${slug}` },
    openGraph: { title: page.title, description: page.description, url: `/${slug}` },
  };
}

export default async function InfoPageRoute({ params }: Props) {
  const { slug } = await params;
  if (!isInfoPage(slug)) notFound();

  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const page = dict.pages[slug];
  const fmt = intlLocales[locale];

  // Delivery figures always come from lib/constants.ts, never from translated text.
  const sections = page.sections.map((s) => ({
    h: s.h,
    p: s.p
      .replace("{fee}", formatMoney(DELIVERY_FEE, fmt))
      .replace("{threshold}", formatMoney(FREE_DELIVERY_THRESHOLD, fmt)),
  }));

  return (
    <ContentPage
      homeLabel={dict.pages.common.home}
      title={page.title}
      intro={page.intro}
      sections={sections}
      contact={slug === "contact" ? dict.pages.contact : undefined}
      locale={locale}
    />
  );
}
