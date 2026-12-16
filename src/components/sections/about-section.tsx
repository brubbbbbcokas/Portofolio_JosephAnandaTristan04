"use client";

import { useState } from "react";
import { GraduationCap, Layers, Sparkles } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { useLocale } from "@/components/providers/app-providers";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { PROFILE_DATA } from "@/data/profile";
import { cn } from "@/lib/cn";
import { pickList, pickText, UI_COPY } from "@/lib/i18n";

export function AboutSection() {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];
  const [selectedYearIdx, setSelectedYearIdx] = useState(
    PROFILE_DATA.journey.length - 1
  );

  const activeStep =
    PROFILE_DATA.journey[selectedYearIdx] ?? PROFILE_DATA.journey[0];

  return (
    <section id="about" className="border-b border-soft-white/8 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl space-y-14 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={copy.aboutEyebrow}
            title={copy.aboutHeading}
            subtitle={pickText(PROFILE_DATA.summary, locale)}
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <Reveal delay={0.05} variant="pop">
              <SpotlightCard className="rounded-2xl border border-soft-white/10 bg-deep-navy p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-violet">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>
                  {locale === "en" ? "Working Philosophy" : "Filosofi Kerja"}
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-soft-white sm:text-2xl">
                “{pickText(PROFILE_DATA.philosophyTitle, locale)}”
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-gray sm:text-base">
                {pickText(PROFILE_DATA.philosophyBody, locale)}
              </p>
              </SpotlightCard>
            </Reveal>

            <Reveal delay={0.12} variant="pop">
              <SpotlightCard className="rounded-2xl border border-soft-white/10 bg-deep-navy p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-electric">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.educationTitle}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-soft-white">
                    {PROFILE_DATA.education.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-soft-white/90">
                    {pickText(PROFILE_DATA.education.degree, locale)} ·{" "}
                    <span className="text-electric">
                      {pickText(PROFILE_DATA.education.specialization, locale)}
                    </span>
                  </p>
                </div>
                <span className="shrink-0 rounded-lg border border-soft-white/12 bg-midnight px-3 py-1.5 text-xs font-medium text-muted-gray">
                  {pickText(PROFILE_DATA.education.period, locale)}
                </span>
              </div>

              <p className="mt-2 text-xs text-muted-gray">
                {PROFILE_DATA.education.location}
              </p>

              <div className="mt-5 border-t border-soft-white/10 pt-5">
                <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-gray">
                  <Layers className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                  {locale === "en"
                    ? "Relevant Academic Areas"
                    : "Bidang Akademik Relevan"}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {pickList(PROFILE_DATA.education.relevantAreas, locale).map(
                    (area) => (
                      <li
                        key={area}
                        className="rounded-md border border-soft-white/10 bg-midnight/80 px-2.5 py-1 text-xs font-medium text-soft-white/90 transition-colors hover:border-electric/50 hover:text-soft-white"
                      >
                        {area}
                      </li>
                    )
                  )}
                </ul>
              </div>
              </SpotlightCard>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-6" delay={0.15} variant="pop">
            <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-soft-white/10 bg-deep-navy p-6 sm:p-8">
              <div>
                <p className="font-editorial text-xs font-semibold uppercase tracking-[0.2em] text-electric">
                  {copy.journeyTitle}
                </p>
                <p className="mt-1 text-sm text-muted-gray">
                  {locale === "en"
                    ? "Select a milestone to trace how academic foundations evolved into enterprise QA practice."
                    : "Pilih tahun untuk menelusuri perjalanan dari fondasi akademik hingga praktik QA enterprise."}
                </p>

                <div
                  role="tablist"
                  aria-label={copy.journeyTitle}
                  className="mt-6 grid grid-cols-4 gap-2"
                >
                  {PROFILE_DATA.journey.map((step, index) => {
                    const isSelected = index === selectedYearIdx;
                    return (
                      <button
                        key={step.year}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setSelectedYearIdx(index)}
                        className={cn(
                          "btn-alive min-h-11 rounded-xl border px-3 py-2.5 text-center font-display text-sm font-bold",
                          isSelected
                            ? "border-electric bg-electric/15 text-soft-white"
                            : "border-soft-white/10 bg-midnight/60 text-muted-gray hover:border-soft-white/30 hover:text-soft-white"
                        )}
                      >
                        {step.year}
                      </button>
                    );
                  })}
                </div>
              </div>

              {activeStep ? (
                <div
                  role="tabpanel"
                  className="mt-6 rounded-xl border border-soft-white/10 bg-midnight/80 p-5 transition-colors hover:border-electric/35 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-electric/15 px-2.5 py-1 font-display text-xs font-bold text-electric">
                      {activeStep.year}
                    </span>
                    <span className="text-xs text-muted-gray">
                      {pickText(activeStep.subtitle, locale)}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-semibold text-soft-white">
                    {pickText(activeStep.title, locale)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-gray sm:text-base">
                    {pickText(activeStep.description, locale)}
                  </p>
                </div>
              ) : null}

              <div className="mt-6 grid grid-cols-3 gap-3 border-t border-soft-white/10 pt-5 text-center">
                <div className="rounded-lg border border-transparent bg-midnight/60 px-2 py-2.5 sm:px-3 transition-colors hover:border-soft-white/15">
                  <p className="font-display text-sm font-bold text-soft-white">
                    Big Data
                  </p>
                  <p className="text-[10px] text-muted-gray sm:text-[11px]">
                    {locale === "en" ? "Specialization" : "Peminatan"}
                  </p>
                </div>
                <div className="rounded-lg border border-transparent bg-midnight/60 px-2 py-2.5 sm:px-3 transition-colors hover:border-electric/35">
                  <p className="font-display text-sm font-bold text-electric">
                    QA & UAT
                  </p>
                  <p className="text-[10px] text-muted-gray sm:text-[11px]">
                    {locale === "en" ? "Industry Intern" : "Magang Industri"}
                  </p>
                </div>
                <div className="rounded-lg border border-transparent bg-midnight/60 px-2 py-2.5 sm:px-3 transition-colors hover:border-violet/35">
                  <p className="font-display text-sm font-bold text-violet">
                    SQL & ML
                  </p>
                  <p className="text-[10px] text-muted-gray sm:text-[11px]">
                    {locale === "en" ? "Lab & Projects" : "Lab & Proyek"}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}