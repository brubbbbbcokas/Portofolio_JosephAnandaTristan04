"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Download, Globe, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/config/site";
import { useLocale } from "@/components/providers/app-providers";
import { useActiveSection } from "@/hooks/use-active-section";
import { showSuccessToast } from "@/lib/alerts";
import { cn } from "@/lib/cn";
import { pickText, UI_COPY } from "@/lib/i18n";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const { locale, toggleLocale } = useLocale();
  const copy = UI_COPY[locale];
  const { activeId, lockSection, scrolled, scrollProgress } = useActiveSection(
    SECTION_IDS,
    "home"
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);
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

  const notifyCvDownload = () => {
    void showSuccessToast(
      locale === "en" ? "Downloading CV" : "Mengunduh CV",
      SITE_CONFIG.cvFilename
    );
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 backdrop-blur-md",
        scrolled
          ? "border-soft-white/15 bg-midnight/95 shadow-[0_10px_30px_-16px_rgba(8,11,24,0.9)]"
          : "border-soft-white/10 bg-midnight/85"
      )}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 rounded-md bg-electric px-4 py-2 text-sm font-semibold text-soft-white shadow-lg"
      >
        {copy.skipToContent}
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          onClick={() => lockSection("home")}
          className="font-display text-base font-bold tracking-tight text-soft-white transition-colors hover:text-electric sm:text-lg"
        >
          {SITE_CONFIG.siteName}
        </a>

        <nav
          aria-label="Primary"
          onMouseLeave={() => setHoveredId(null)}
          className="hidden items-center gap-1 rounded-xl border border-soft-white/8 bg-deep-navy/45 p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            const isHovered = hoveredId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => lockSection(item.id)}
                onMouseEnter={() => setHoveredId(item.id)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "relative z-10 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200",
                  isActive
                    ? "text-soft-white"
                    : "text-muted-gray hover:text-soft-white"
                )}
              >
                {isHovered && !isActive ? (
                  <motion.span
                    layoutId="hoverNavPill"
                    className="absolute inset-0 -z-10 rounded-lg bg-soft-white/7"
                    transition={{ type: "spring", stiffness: 450, damping: 34 }}
                  />
                ) : null}

                {isActive ? (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 -z-10 rounded-lg border border-electric/45 bg-deep-navy shadow-[0_0_20px_-6px_rgba(71,123,255,0.55)]"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  >
                    <span className="absolute right-2.5 bottom-0 left-2.5 h-[2px] rounded-full bg-gradient-to-r from-electric to-violet" />
                  </motion.span>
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
            className="btn-alive inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-soft-white/12 bg-deep-navy px-2.5 py-2 text-xs font-semibold uppercase tracking-wider text-muted-gray hover:border-electric/50 hover:text-soft-white"
          >
            <Globe className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
            <span>{locale.toUpperCase()}</span>
          </button>

          <a
            href={SITE_CONFIG.cvPath}
            download={SITE_CONFIG.cvFilename}
            onClick={notifyCvDownload}
            className="btn-alive group hidden min-h-10 items-center gap-2 rounded-lg bg-electric px-3.5 py-2 text-sm font-semibold text-soft-white hover:bg-electric/90 sm:inline-flex"
          >
            <Download
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
            <span>{copy.downloadCv}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-soft-white/12 bg-deep-navy text-soft-white transition-colors hover:border-electric/50 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Smooth scroll progress indicator */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-soft-white/5"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-electric via-violet to-electric transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-soft-white/10 bg-midnight px-4 py-4 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => {
                        lockSection(item.id);
                        setMobileOpen(false);
                      }}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex min-h-11 items-center justify-between rounded-lg border px-3.5 py-2.5 text-base font-medium transition-colors",
                        isActive
                          ? "border-electric/45 bg-deep-navy text-soft-white"
                          : "border-transparent text-muted-gray hover:bg-deep-navy/60 hover:text-soft-white"
                      )}
                    >
                      <span>{pickText(item.label, locale)}</span>
                      {isActive ? (
                        <span className="h-2 w-2 rounded-full bg-electric" aria-hidden="true" />
                      ) : null}
                    </a>
                  </li>
                );
              })}
              <li className="pt-2">
                <a
                  href={SITE_CONFIG.cvPath}
                  download={SITE_CONFIG.cvFilename}
                  onClick={() => {
                    setMobileOpen(false);
                    notifyCvDownload();
                  }}
                  className="btn-alive flex min-h-11 items-center justify-center gap-2 rounded-lg bg-electric px-4 py-2.5 text-sm font-semibold text-soft-white"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.downloadCv}</span>
                </a>
              </li>
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
