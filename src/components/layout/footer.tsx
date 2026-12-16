import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site-config";
import type { Dictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { LogoMark, Wordmark } from "@/components/brand/logo";
import { LocaleSwitcher } from "./locale-switcher";

function FooterLinks({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-semibold text-brand-50">{title}</h2>
      <ul className="space-y-2.5 text-sm text-brand-200">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="transition-colors hover:text-gold-300">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const socials = [
    { href: SITE.social.instagram, label: "Instagram", Icon: Instagram },
    { href: SITE.social.facebook, label: "Facebook", Icon: Facebook },
  ].filter((s) => s.href);

  return (
    <footer className="bg-brand-950 text-brand-200">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:px-8 lg:py-14">
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex items-center gap-2.5" aria-label={dict.nav.brandAlt}>
            <LogoMark />
            <Wordmark className="text-brand-50" accentClassName="text-gold-300" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{dict.footer.tagline}</p>
          {socials.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-300">
                {dict.footer.followUs}
              </p>
              <ul className="flex gap-3">
                {socials.map(({ href, label, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-900 text-brand-200 hover:text-gold-300"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <FooterLinks
          title={dict.footer.explore}
          links={[
            { href: "/shop", label: dict.nav.shop },
            { href: "/about", label: dict.nav.about },
            { href: "/contact", label: dict.nav.contact },
            { href: "/account/orders", label: dict.footer.trackOrder },
          ]}
        />

        <FooterLinks
          title={dict.footer.help}
          links={[
            { href: "/shipping", label: dict.pages.shipping.title },
            { href: "/returns", label: dict.pages.returns.title },
            { href: "/privacy", label: dict.pages.privacy.title },
            { href: "/terms", label: dict.pages.terms.title },
          ]}
        />

        <div className="col-span-2 lg:col-span-1">
          <h2 className="mb-4 text-sm font-semibold text-brand-50">{dict.footer.contact}</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
              {SITE.city[locale]}
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
              <a href={`tel:${SITE.phone.href}`} dir="ltr" className="hover:text-gold-300">
                {SITE.phone.display}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
              <a href={`mailto:${SITE.email}`} className="hover:text-gold-300">
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-brand-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} DateMarket. {dict.footer.rights}
          </p>
          <div className="flex items-center gap-5">
            <span>{dict.footer.payment}</span>
            <div className="text-brand-100 [&_select]:text-brand-100 [&_svg]:text-brand-300 [&_option]:text-stone-900">
              <LocaleSwitcher current={locale} label={dict.nav.language} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
