"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Download, Globe, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/config/site";
import { useLocale } from "@/components/providers/app-providers";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/cn";
import { pickText, UI_COPY } from "@/lib/i18n";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const { locale, toggleLocale } = useLocale();
  const copy = UI_COPY[locale];
  const activeId = useActiveSection(SECTION_IDS, "home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-soft-white/10 bg-midnight/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-md bg-electric px-4 py-2 text-sm font-semibold text-soft-white shadow-lg"
      >
        {copy.skipToContent}
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-soft-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-electric/40 bg-deep-navy font-display text-xs font-bold text-electric transition-colors group-hover:border-electric group-hover:bg-electric/15">
            JT
          </span>
          <span className="hidden font-display text-base sm:inline">
            {SITE_CONFIG.siteName}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-soft-white"
                    : "text-muted-gray hover:text-soft-white"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 -z-10 rounded-lg border border-electric/35 bg-deep-navy"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                {pickText(item.label, locale)}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={
              locale === "en"
                ? "Switch language to Indonesian"
                : "Ganti bahasa ke Inggris"
            }
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-soft-white/12 bg-deep-navy px-2.5 py-2 text-xs font-semibold uppercase tracking-wider text-muted-gray transition-colors hover:border-electric/50 hover:text-soft-white"
          >
            <Globe className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
            <span>{locale.toUpperCase()}</span>
          </button>

          <a
            href={SITE_CONFIG.cvPath}
            download={SITE_CONFIG.cvFilename}
            className="hidden min-h-10 items-center gap-2 rounded-lg bg-electric px-3.5 py-2 text-sm font-semibold text-soft-white transition-colors hover:bg-electric/90 sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{copy.downloadCv}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-soft-white/12 bg-deep-navy text-soft-white md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-soft-white/10 bg-midnight px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "flex min-h-11 items-center rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors",
                      isActive
                        ? "border border-electric/35 bg-deep-navy text-soft-white"
                        : "text-muted-gray hover:bg-deep-navy/60 hover:text-soft-white"
                    )}
                  >
                    {pickText(item.label, locale)}
                  </a>
                </li>
              );
            })}
            <li className="pt-2">
              <a
                href={SITE_CONFIG.cvPath}
                download={SITE_CONFIG.cvFilename}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-electric px-4 py-2.5 text-sm font-semibold text-soft-white"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{copy.downloadCv}</span>
              </a>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}