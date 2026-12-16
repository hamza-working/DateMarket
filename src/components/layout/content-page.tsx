import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site-config";
import type { Locale } from "@/i18n/config";

type Section = { h: string; p: string };

export function ContentPage({
  homeLabel,
  title,
  intro,
  sections,
  contact,
  locale,
}: {
  homeLabel: string;
  title: string;
  intro: string;
  sections: Section[];
  contact?: { phone: string; email: string; city: string };
  locale: Locale;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-stone-500">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-brand-800">
              {homeLabel}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-stone-700">
            {title}
          </li>
        </ol>
      </nav>

      <h1 className="font-display text-3xl font-semibold text-brand-900 sm:text-4xl">{title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-stone-600">{intro}</p>

      {contact && (
        <ul className="mt-8 grid gap-4 sm:grid-cols-3">
          <li className="rounded-2xl border border-brand-100 bg-white p-5 shadow-soft">
            <Phone className="mb-3 h-5 w-5 text-gold-600" aria-hidden="true" />
            <p className="text-sm text-stone-500">{contact.phone}</p>
            <a href={`tel:${SITE.phone.href}`} dir="ltr" className="mt-1 block font-semibold text-brand-900 hover:underline">
              {SITE.phone.display}
            </a>
          </li>
          <li className="rounded-2xl border border-brand-100 bg-white p-5 shadow-soft">
            <Mail className="mb-3 h-5 w-5 text-gold-600" aria-hidden="true" />
            <p className="text-sm text-stone-500">{contact.email}</p>
            <a href={`mailto:${SITE.email}`} className="mt-1 block break-all font-semibold text-brand-900 hover:underline">
              {SITE.email}
            </a>
          </li>
          <li className="rounded-2xl border border-brand-100 bg-white p-5 shadow-soft">
            <MapPin className="mb-3 h-5 w-5 text-gold-600" aria-hidden="true" />
            <p className="text-sm text-stone-500">{contact.city}</p>
            <p className="mt-1 font-semibold text-brand-900">{SITE.city[locale]}</p>
          </li>
        </ul>
      )}

      <div className="mt-10 space-y-8">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-xl font-semibold text-brand-900">{s.h}</h2>
            <p className="mt-2 leading-relaxed text-stone-700">{s.p}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
