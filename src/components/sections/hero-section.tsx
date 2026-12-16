"use client";

import { ArrowDownRight, ArrowRight, Download, MapPin } from "lucide-react";
import { useLocale } from "@/components/providers/app-providers";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { KineticRoleBadge } from "@/components/ui/kinetic-role-badge";
import { SITE_CONFIG } from "@/config/site";
import { PROFILE_DATA } from "@/data/profile";
import { showSuccessToast } from "@/lib/alerts";
import { pickText, UI_COPY } from "@/lib/i18n";

export function HeroSection() {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];

  const handleCvToast = () => {
    void showSuccessToast(
      locale === "en" ? "Downloading CV" : "Mengunduh CV",
      SITE_CONFIG.cvFilename
    );
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-soft-white/8 bg-editorial-grid pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="ambient-glow-drift pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-electric/14 blur-[72px] sm:blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="ambient-glow-drift pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-violet/12 blur-[72px] sm:blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="space-y-7 lg:col-span-7">
          <div className="hero-enter flex flex-wrap items-center gap-3">
            {PROFILE_DATA.availability.isAvailable ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-electric/35 bg-deep-navy px-3.5 py-1.5 text-xs font-medium text-soft-white transition-colors hover:border-electric">
                <span
                  className="live-dot-pulse h-2 w-2 rounded-full bg-electric"
                  aria-hidden="true"
                />
                {pickText(PROFILE_DATA.availability.label, locale)}
              </span>
            ) : null}

            <span className="inline-flex items-center gap-1.5 rounded-full border border-soft-white/10 bg-deep-navy/70 px-3 py-1.5 text-xs text-muted-gray transition-colors hover:border-violet/45 hover:text-soft-white">
              <MapPin className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
              {PROFILE_DATA.location}
            </span>
          </div>

          <div className="hero-enter-delay-1 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-sm font-medium tracking-wide text-muted-gray sm:text-base">
              <span className="font-display font-semibold text-soft-white">
                {PROFILE_DATA.name}
              </span>
              <span aria-hidden="true">·</span>
              <KineticRoleBadge />
            </div>

            <h1 className="font-display text-[2.75rem] font-bold leading-[0.95] tracking-tight text-soft-white sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
              <span className="block">{PROFILE_DATA.headlineLines[0]}</span>
              <span className="block bg-gradient-to-r from-electric via-electric to-violet bg-clip-text text-transparent">
                {PROFILE_DATA.headlineLines[1]}
              </span>
              <span className="block text-soft-white">
                {PROFILE_DATA.headlineLines[2].replace(".", "")}
                <span className="text-violet">.</span>
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted-gray sm:text-lg">
              {pickText(PROFILE_DATA.heroSubheadline, locale)}
            </p>
          </div>

          <div className="hero-enter-delay-2 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="btn-alive group inline-flex min-h-11 items-center gap-2 rounded-lg bg-electric px-5 py-3 text-sm font-semibold text-soft-white hover:bg-electric/90"
            >
              <span>{copy.exploreWork}</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={SITE_CONFIG.cvPath}
              download={SITE_CONFIG.cvFilename}
              onClick={handleCvToast}
              className="btn-alive group inline-flex min-h-11 items-center gap-2 rounded-lg border border-soft-white/15 bg-deep-navy px-5 py-3 text-sm font-semibold text-soft-white hover:border-electric/60 hover:bg-deep-navy/85"
            >
              <Download
                className="h-4 w-4 text-electric transition-transform duration-200 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span>{copy.downloadCv}</span>
            </a>

            <a
              href="#contact"
              className="group inline-flex min-h-11 items-center gap-1.5 rounded-lg px-4 py-3 text-sm font-semibold text-muted-gray transition-colors hover:text-soft-white"
            >
              <span>{copy.letsConnect}</span>
              <ArrowRight
                className="h-4 w-4 text-violet transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          <dl className="hero-enter-delay-3 grid grid-cols-1 gap-4 border-t border-soft-white/10 pt-6 sm:grid-cols-3">
            <div className="rounded-lg border border-transparent p-2.5 transition-colors hover:border-soft-white/12 hover:bg-deep-navy/60">
              <dt className="text-xs uppercase tracking-wider text-muted-gray">
                {locale === "en" ? "Institution" : "Universitas"}
              </dt>
              <dd className="mt-1 font-display text-sm font-semibold text-soft-white">
                UMN · {PROFILE_DATA.education.specialization.en}
              </dd>
            </div>
            <div className="rounded-lg border border-transparent p-2.5 transition-colors hover:border-electric/25 hover:bg-deep-navy/60">
              <dt className="text-xs uppercase tracking-wider text-muted-gray">
                {locale === "en" ? "QA Experience" : "Pengalaman QA"}
              </dt>
              <dd className="mt-1 font-display text-sm font-semibold text-soft-white">
                Telkomsigma (2026)
              </dd>
            </div>
            <div className="rounded-lg border border-transparent p-2.5 transition-colors hover:border-violet/25 hover:bg-deep-navy/60">
              <dt className="text-xs uppercase tracking-wider text-muted-gray">
                {locale === "en" ? "Academic Mentoring" : "Asisten Lab"}
              </dt>
              <dd className="mt-1 font-display text-sm font-semibold text-soft-white">
                Database System Lab (2025)
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-5">
          <HeroCanvas />
        </div>
      </div>
    </section>
  );
}
