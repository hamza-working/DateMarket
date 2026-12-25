import Link from "next/link";
import { ArrowRight, Banknote, Package, PackageCheck, Phone, ShieldCheck, TreePalm, Truck } from "lucide-react";
import { getFeaturedProducts } from "@/lib/services/product-service";
import { ProductCard } from "@/components/store/product-card";
import { NewsletterForm } from "@/components/home/newsletter-form";
import { SectionHeading } from "@/components/home/section-heading";
import { MoroccanPattern } from "@/components/brand/moroccan-pattern";
import { FREE_DELIVERY_THRESHOLD } from "@/lib/constants";
import { SITE } from "@/lib/site-config";
import { formatMoney } from "@/lib/utils/money";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocale } from "@/i18n/get-locale";
import { intlLocales } from "@/i18n/config";

/** The store part of the homepage: trust strip, featured products, reasons to buy, promotion, reviews, newsletter. */
export async function StoreSections() {
  const locale = await getLocale();
  const [dict, featured] = await Promise.all([getDictionary(locale), getFeaturedProducts(8)]);
  const h = dict.home;
  const amount = formatMoney(FREE_DELIVERY_THRESHOLD, intlLocales[locale]);
  const withAmount = (text: string) => text.replace("{amount}", amount);

  const trustIcons = [Banknote, Truck, PackageCheck, Phone];
  const whyIcons = [ShieldCheck, TreePalm, Package, Truck];

  return (
    <>
      {/* Trust strip */}
      <section aria-label={h.why.title} className="mx-auto mt-14 max-w-6xl px-4 sm:px-6">
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-brand-100 bg-brand-100 shadow-lift sm:grid-cols-2 lg:grid-cols-4">
          {h.trust.map((item, i) => {
            const Icon = trustIcons[i];
            return (
              <li key={item.title} className="flex items-start gap-4 bg-white p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-800">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-semibold text-brand-900">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-600">{withAmount(item.text)}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Featured products */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading title={h.featured.title} subtitle={h.featured.subtitle} />
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-800 hover:underline"
            >
              {h.featured.viewAll}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Why choose us */}
      <section className="bg-cream py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading title={h.why.title} align="center" />
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {h.why.items.map((item, i) => {
              const Icon = whyIcons[i];
              return (
                <li key={item.title} className="rounded-3xl border border-brand-100 bg-white p-5 shadow-soft sm:p-7">
                  <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-900 text-gold-300">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold text-brand-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Promotion: the free-delivery threshold is the real value from lib/constants.ts */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-900 px-8 py-14 text-center sm:px-14 md:text-start">
          <MoroccanPattern className="text-gold-300 opacity-[0.08]" />
          <div className="relative flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-semibold leading-tight text-brand-50 sm:text-4xl">
                {withAmount(h.promo.title)}
              </h2>
              <p className="mt-3 text-lg text-brand-200">{h.promo.text}</p>
            </div>
            <Link
              href="/shop"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-gold-400 px-8 font-semibold text-brand-950 transition-colors hover:bg-gold-300"
            >
              {h.promo.cta}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials: rendered only when real reviews are added in lib/site-config.ts */}
      {SITE.testimonials.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <SectionHeading title={h.testimonials.title} subtitle={h.testimonials.subtitle} align="center" />
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {SITE.testimonials.map((t) => (
              <li key={t.author} className="rounded-3xl border border-brand-100 bg-white p-7 shadow-soft">
                <blockquote className="leading-relaxed text-stone-700">{t.quote}</blockquote>
                <p className="mt-5 text-sm font-semibold text-brand-900">{t.author}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Newsletter */}
      <section className="bg-palm-900 py-14 lg:py-20">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-white">{h.newsletter.title}</h2>
          <p className="mt-3 text-brand-100">{h.newsletter.text}</p>
          <NewsletterForm labels={h.newsletter} />
        </div>
      </section>
    </>
  );
}
