"use client";

import { BarChart3, BrainCircuit, CheckSquare, Database, Users2 } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { useLocale } from "@/components/providers/app-providers";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { SKILLS_DATA } from "@/data/skills";
import { cn } from "@/lib/cn";
import { pickText, UI_COPY } from "@/lib/i18n";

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

  return (
    <section
      id="skills"
      className="border-b border-soft-white/8 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={copy.skillsEyebrow}
            title={copy.skillsHeading}
            subtitle={copy.skillsSub}
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILLS_DATA.map((category, idx) => {
            const Icon =
              CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] ??
              CheckSquare;
            const isBlue = category.accent === "blue";

            return (
              <Reveal
                key={category.id}
                delay={Math.min(idx * 0.05, 0.2)}
                className={cn(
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

                    <ul className="mt-6 space-y-3">
                      {category.skills.map((skill) => (
                        <li
                          key={skill.name}
                          className="rounded-xl border border-soft-white/8 bg-midnight/70 px-3.5 py-2.5 transition-colors duration-200 hover:border-electric/40 hover:bg-midnight"
                        >
                          <p className="font-display text-sm font-semibold text-soft-white">
                            {skill.name}
                          </p>
                          <p className="mt-0.5 text-xs leading-relaxed text-muted-gray">
                            {pickText(skill.context, locale)}
                          </p>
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