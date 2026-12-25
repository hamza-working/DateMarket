import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, Banknote, Package, PackageCheck, Phone, ShieldCheck, TreePalm, Truck } from "lucide-react";
import { getFeaturedProducts, getCategories } from "@/lib/services/product-service";
import { ProductCard } from "@/components/store/product-card";
import { NewsletterForm } from "@/components/home/newsletter-form";
import { HeroVisual } from "@/components/home/hero-visual";
import { MoroccanPattern } from "@/components/brand/moroccan-pattern";
import { FREE_DELIVERY_THRESHOLD } from "@/lib/constants";
import { SITE } from "@/lib/site-config";
import { formatMoney } from "@/lib/utils/money";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocale } from "@/i18n/get-locale";
import { intlLocales } from "@/i18n/config";

// Store photography lives in /public/images (optimised WebP copies of the owner's photos).
const HERO_IMAGE = "/images/medjool-portrait.webp";
const STORY_IMAGE = "/images/palm-grove.webp";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary(await getLocale());
  return {
    title: { absolute: `DateMarket — ${dict.home.hero.title}` },
    description: dict.home.hero.description,
    alternates: { canonical: "/" },
  };
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "start",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p
          className={`mb-3 flex items-center gap-3 text-sm font-semibold tracking-wide text-gold-600 ${
            align === "center" ? "justify-center" : ""
          }`}
        >
          <span className="h-px w-8 bg-gold-400" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-semibold leading-tight text-brand-900 sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-lg text-stone-600">{subtitle}</p>}
    </div>
  );
}

export default async function HomePage() {
  const locale = await getLocale();
  const [dict, featured, categories] = await Promise.all([
    getDictionary(locale),
    getFeaturedProducts(8),
    getCategories(),
  ]);
  const h = dict.home;
  const amount = formatMoney(FREE_DELIVERY_THRESHOLD, intlLocales[locale]);
  const withAmount = (text: string) => text.replace("{amount}", amount);

  const trustIcons = [Banknote, Truck, PackageCheck, Phone];
  const whyIcons = [ShieldCheck, TreePalm, Package, Truck];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream">
        <MoroccanPattern className="text-brand-700 opacity-[0.07] [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-20 pt-8 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-8 lg:pb-28 lg:pt-20">
          <div className="text-center lg:text-start">
            <p
              className="animate-fade-up mb-5 inline-flex items-center gap-3 text-sm font-semibold tracking-wide text-gold-600"
            >
              <span className="h-px w-8 bg-gold-400" aria-hidden="true" />
              {h.hero.eyebrow}
            </p>
            <h1
              className="animate-fade-up font-display text-4xl font-semibold leading-[1.2] text-brand-900 sm:text-5xl lg:text-6xl"
              style={{ animationDelay: "80ms" }}
            >
              {h.hero.title}
            </h1>
            <p
              className="animate-fade-up mx-auto mt-6 max-w-xl text-lg leading-relaxed text-stone-700 lg:mx-0"
              style={{ animationDelay: "160ms" }}
            >
              {h.hero.description}
            </p>
            <div
              className="animate-fade-up mt-9 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start"
              style={{ animationDelay: "240ms" }}
            >
              <Link
                href="/shop"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brand-800 px-8 font-medium text-white shadow-soft transition-colors hover:bg-brand-900"
              >
                {h.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex h-12 items-center justify-center rounded-full border border-brand-300 px-8 font-medium text-brand-900 transition-colors hover:bg-white"
              >
                {h.hero.ctaSecondary}
              </Link>
            </div>
          </div>

          <HeroVisual src={HERO_IMAGE} alt={h.hero.imageAlt} />
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label={h.why.title} className="relative z-10 mx-auto -mt-12 max-w-6xl px-4 sm:px-6">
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

      {/* Categories */}
      {categories.length > 0 && (
        <section className="bg-cream py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading title={h.categories.title} subtitle={h.categories.subtitle} />
            <div className="mt-10 space-y-12">
              {(["MOROCCAN", "INTERNATIONAL"] as const).map((group) => {
                const list = categories.filter((c) => c.originGroup === group);
                if (list.length === 0) return null;
                return (
                  <div key={group}>
                    <h3 className="mb-5 text-lg font-semibold text-brand-800">{dict.origin[group]}</h3>
                    <ul className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
                      {list.map((cat) => (
                        <li key={cat.id}>
                          <Link
                            href={`/categories/${cat.slug}`}
                            className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-brand-100 shadow-soft"
                          >
                            {cat.image ? (
                              <Image
                                src={cat.image}
                                alt=""
                                fill
                                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            ) : (
                              <TreePalm className="absolute end-3 top-3 h-7 w-7 text-brand-400" aria-hidden="true" />
                            )}
                            <span
                              className="absolute inset-0 bg-gradient-to-t from-brand-950/75 via-brand-950/10 to-transparent"
                              aria-hidden="true"
                            />
                            <span className="absolute inset-x-4 bottom-4 text-lg font-semibold text-white">
                              {cat.name}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Brand story */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-24">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="absolute -start-3 -top-3 h-full w-full rounded-3xl border border-gold-400/60" aria-hidden="true" />
          <div className="relative aspect-[5/4] overflow-hidden rounded-3xl shadow-lift">
            <Image
              src={STORY_IMAGE}
              alt={h.story.imageAlt}
              fill
              sizes="(min-width: 1024px) 560px, 90vw"
              className="object-cover"
            />
          </div>
        </div>
        <div>
          <SectionHeading eyebrow={h.story.eyebrow} title={h.story.title} />
          <p className="mt-5 text-lg leading-relaxed text-stone-700">{h.story.text1}</p>
          <p className="mt-4 leading-relaxed text-stone-600">{h.story.text2}</p>
          <Link
            href="/about"
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full border border-brand-300 px-7 font-medium text-brand-900 transition-colors hover:bg-brand-50"
          >
            {h.story.cta}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Cinematic journey: entry point to /journey */}
      <section className="bg-palm-900 text-ivory">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="mb-2 text-sm font-semibold tracking-wide text-gold-300">{dict.journey.banner.eyebrow}</p>
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">{dict.journey.banner.title}</h2>
          </div>
          <Link
            href="/journey"
            className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 font-semibold text-brand-950 transition-colors hover:bg-gold-300"
          >
            {dict.journey.banner.cta}
            <ArrowRight className="size-5 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </section>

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
    </div>
  );
}
