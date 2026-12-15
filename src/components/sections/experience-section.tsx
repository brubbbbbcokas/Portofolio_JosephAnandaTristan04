"use client";

import { useState } from "react";
import { Briefcase, Building2, Calendar, CheckCircle2, MapPin, Users } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { useLocale } from "@/components/providers/app-providers";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { EXPERIENCE_DATA } from "@/data/experience";
import { cn } from "@/lib/cn";
import { pickList, pickText, UI_COPY } from "@/lib/i18n";
import type { ExperienceKind } from "@/types/portfolio";

type FilterValue = "all" | ExperienceKind;

export function ExperienceSection() {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];
  const [filter, setFilter] = useState<FilterValue>("all");

  const filtered =
    filter === "all"
      ? EXPERIENCE_DATA
      : EXPERIENCE_DATA.filter((item) => item.kind === filter);

  return (
    <section
      id="experience"
      className="border-b border-soft-white/8 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeader
              eyebrow={copy.experienceEyebrow}
              title={copy.experienceHeading}
              subtitle={copy.experienceSub}
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div
              className="inline-flex flex-wrap gap-1.5 rounded-xl border border-soft-white/10 bg-deep-navy p-1.5"
              role="group"
              aria-label={
                locale === "en" ? "Filter experience type" : "Saring tipe pengalaman"
              }
            >
              {(
                [
                  { id: "all", label: copy.allTab },
                  { id: "work", label: copy.workTab },
                  { id: "organization", label: copy.orgTab },
                ] as const
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(tab.id)}
                    className={cn(
                      "btn-alive min-h-10 rounded-lg px-3.5 py-2 text-xs font-semibold sm:text-sm",
                      active
                        ? "bg-electric text-soft-white"
                        : "text-muted-gray hover:bg-midnight/60 hover:text-soft-white"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <ol className="relative space-y-6 border-l border-soft-white/12 pl-6 sm:pl-8">
          {filtered.map((item, idx) => (
            <li key={item.id} className="group relative">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 transition-transform duration-200 group-hover:scale-125 sm:-left-[39px]",
                  item.highlight
                    ? "border-electric bg-electric shadow-[0_0_16px_rgba(71,123,255,0.65)]"
                    : item.kind === "work"
                    ? "border-electric bg-midnight group-hover:bg-electric/40"
                    : "border-violet bg-midnight group-hover:bg-violet/40"
                )}
              />

              <Reveal delay={Math.min(idx * 0.05, 0.25)}>
                <SpotlightCard
                  className={cn(
                    "rounded-2xl border p-6 sm:p-8",
                    item.highlight
                      ? "border-electric/40 bg-deep-navy"
                      : "border-soft-white/10 bg-deep-navy/75"
                  )}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider",
                            item.kind === "work"
                              ? "bg-electric/15 text-electric"
                              : "bg-violet/15 text-violet"
                          )}
                        >
                          {item.kind === "work" ? (
                            <Briefcase className="h-3 w-3" aria-hidden="true" />
                          ) : (
                            <Users className="h-3 w-3" aria-hidden="true" />
                          )}
                          {item.kind === "work"
                            ? locale === "en"
                              ? "Professional"
                              : "Profesional"
                            : locale === "en"
                            ? "Organization"
                            : "Organisasi"}
                        </span>

                        {item.highlight ? (
                          <span className="rounded-md border border-electric/35 bg-midnight px-2.5 py-1 text-[11px] font-semibold text-soft-white">
                            {locale === "en" ? "Key Industry Milestone" : "Pencapaian Industri"}
                          </span>
                        ) : null}
                      </div>

                      <h3 className="pt-1 font-display text-xl font-bold text-soft-white transition-colors group-hover:text-electric sm:text-2xl">
                        {pickText(item.role, locale)}
                      </h3>
                      <p className="flex items-center gap-2 text-sm font-semibold text-soft-white/90 sm:text-base">
                        <Building2
                          className="h-4 w-4 shrink-0 text-electric"
                          aria-hidden="true"
                        />
                        {item.organization}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-1.5 text-xs text-muted-gray sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-soft-white/10 bg-midnight px-3 py-1.5 font-medium text-soft-white">
                        <Calendar className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                        {pickText(item.period, locale)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-xs leading-relaxed text-muted-gray/90 sm:text-sm">
                    {pickText(item.context, locale)}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-soft-white/90 sm:text-base">
                    {pickText(item.description, locale)}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-soft-white/10 pt-5">
                    {pickList(item.responsibilities, locale).map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-gray"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-electric"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-soft-white/10 bg-midnight/85 px-2.5 py-1 text-xs font-medium text-soft-white/85 transition-colors hover:border-electric/50 hover:text-soft-white"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}