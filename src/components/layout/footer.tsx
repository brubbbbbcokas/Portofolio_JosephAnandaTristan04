"use client";

import { ArrowUp, ExternalLink, Mail, MessageCircle } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/brand-icons";
import { useLocale } from "@/components/providers/app-providers";
import { NAV_ITEMS, SITE_CONFIG } from "@/config/site";
import { PROFILE_DATA } from "@/data/profile";
import { pickText, UI_COPY } from "@/lib/i18n";

export function Footer() {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-soft-white/10 bg-deep-navy/60 py-12">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="space-y-3 md:col-span-5">
            <p className="font-display text-xl font-bold text-soft-white">
              {PROFILE_DATA.name}
            </p>
            <p className="font-editorial text-xs font-semibold uppercase tracking-[0.2em] text-electric">
              {SITE_CONFIG.brandTagline}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-muted-gray">
              {copy.footerBrand}
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-4">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-soft-white">
              {locale === "en" ? "Navigation" : "Navigasi"}
            </p>
            <ul className="grid grid-cols-2 gap-2 text-sm text-muted-gray">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="inline-block py-1 transition-colors hover:text-soft-white"
                  >
                    {pickText(item.label, locale)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-3 md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-soft-white">
              {locale === "en" ? "Connect" : "Terhubung"}
            </p>
            <ul className="space-y-2 text-sm text-muted-gray">
              <li>
                <a
                  href={`mailto:${PROFILE_DATA.contact.email}`}
                  className="inline-flex items-center gap-2 py-0.5 hover:text-soft-white"
                >
                  <Mail className="h-4 w-4 text-electric" aria-hidden="true" />
                  <span className="truncate">{PROFILE_DATA.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_DATA.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-0.5 hover:text-soft-white"
                >
                  <MessageCircle className="h-4 w-4 text-electric" aria-hidden="true" />
                  <span>{PROFILE_DATA.contact.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_DATA.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-0.5 hover:text-soft-white"
                >
                  <LinkedInIcon className="h-4 w-4 text-violet" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE_DATA.contact.existingPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 py-0.5 hover:text-soft-white"
                >
                  <ExternalLink className="h-4 w-4 text-muted-gray" aria-hidden="true" />
                  <span>{copy.existingPortfolio}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-soft-white/10 pt-6 text-xs text-muted-gray sm:flex-row sm:items-center">
          <p>
            © <span suppressHydrationWarning>{currentYear}</span> {PROFILE_DATA.name}. {PROFILE_DATA.location}.
          </p>

          <a
            href="#home"
            className="btn-alive group inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-soft-white/12 bg-midnight px-3.5 py-2 text-xs font-semibold text-soft-white hover:border-electric/55"
          >
            <span>{copy.backToTop}</span>
            <ArrowUp className="h-3.5 w-3.5 text-electric transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}