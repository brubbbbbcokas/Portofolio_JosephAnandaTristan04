"use client";

import { useState } from "react";
import { BarChart3, BrainCircuit, CheckSquare, Database, Users2 } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { useLocale } from "@/components/providers/app-providers";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { SKILLS_DATA } from "@/data/skills";
import { cn } from "@/lib/cn";
import { pickText, UI_COPY } from "@/lib/i18n";
import type { SkillCategoryId } from "@/types/portfolio";

const CATEGORY_ICONS = {
  "quality-assurance": CheckSquare,
  "data-analytics": BarChart3,
  "data-science": BrainCircuit,
  "database-development": Database,
  "professional-skills": Users2,
} as const;

export function SkillsSection() {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];
  const [selectedCategory, setSelectedCategory] = useState<"all" | SkillCategoryId>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? SKILLS_DATA
      : SKILLS_DATA.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="border-b border-soft-white/8 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={copy.skillsEyebrow}
            title={copy.skillsHeading}
            subtitle={copy.skillsSub}
          />
        </Reveal>

        <Reveal delay={0.04}>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={
              locale === "en"
                ? "Filter skills by domain"
                : "Saring keahlian berdasarkan domain"
            }
          >
            <button
              type="button"
              aria-pressed={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "btn-alive min-h-10 rounded-lg border px-3.5 py-2 text-xs font-semibold sm:text-sm",
                selectedCategory === "all"
                  ? "border-electric bg-electric text-soft-white"
                  : "border-soft-white/12 bg-deep-navy text-muted-gray hover:border-soft-white/30 hover:text-soft-white"
              )}
            >
              {copy.filterAll}
            </button>
            {SKILLS_DATA.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    "btn-alive min-h-10 rounded-lg border px-3.5 py-2 text-xs font-semibold sm:text-sm",
                    active
                      ? "border-electric bg-electric text-soft-white"
                      : "border-soft-white/12 bg-deep-navy text-muted-gray hover:border-soft-white/30 hover:text-soft-white"
                  )}
                >
                  {pickText(cat.title, locale)}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          className={cn(
            "grid gap-6",
            selectedCategory === "all" ? "md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
          )}
        >
          {visibleCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? CheckSquare;
            const isBlue = category.accent === "blue";

            return (
              <Reveal
                key={category.id}
                delay={Math.min(idx * 0.05, 0.2)}
                className={cn(
                  selectedCategory === "all" &&
                    category.id === "professional-skills" &&
                    "md:col-span-2 lg:col-span-1"
                )}
              >
                <SpotlightCard className="group flex h-full flex-col justify-between rounded-2xl border border-soft-white/10 bg-deep-navy p-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          "flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105",
                          isBlue
                            ? "border-electric/35 bg-electric/12 text-electric group-hover:border-electric"
                            : "border-violet/35 bg-violet/12 text-violet group-hover:border-violet"
                        )}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold text-soft-white">
                          {pickText(category.title, locale)}
                        </h3>
                        <p className="text-xs text-muted-gray">
                          {pickText(category.subtitle, locale)}
                        </p>
                      </div>
                    </div>

                    <ul
                      className={cn(
                        "mt-6 gap-3",
                        selectedCategory === "all"
                          ? "space-y-3"
                          : "grid sm:grid-cols-2 lg:grid-cols-3"
                      )}
                    >
                      {category.skills.map((skill) => (
                        <li
                          key={skill.name}
                          className="group/item flex items-start gap-3 rounded-xl border border-soft-white/8 bg-midnight/70 px-3.5 py-2.5 transition-all duration-200 hover:border-electric/45 hover:bg-midnight"
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              "mt-0.5 inline-flex h-7 min-w-10 shrink-0 items-center justify-center rounded-md border px-1.5 font-display text-[10px] font-bold tracking-wider transition-transform duration-200 group-hover/item:scale-105",
                              isBlue
                                ? "border-electric/30 bg-electric/10 text-electric"
                                : "border-violet/30 bg-violet/10 text-violet"
                            )}
                          >
                            {skill.badge}
                          </span>
                          <div className="min-w-0">
                            <p className="font-display text-sm font-semibold text-soft-white">
                              {skill.name}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-muted-gray">
                              {pickText(skill.context, locale)}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
