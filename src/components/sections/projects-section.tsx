"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { ProjectModal } from "@/components/projects/project-modal";
import { ProjectVisual } from "@/components/projects/project-visual";
import { useLocale } from "@/components/providers/app-providers";
import { SectionHeader } from "@/components/ui/section-header";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { PROJECTS_DATA } from "@/data/projects";
import { cn } from "@/lib/cn";
import { pickText, UI_COPY } from "@/lib/i18n";
import type { ProjectCategory, ProjectItem } from "@/types/portfolio";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Data Science",
  "Data Analytics",
  "IoT",
  "UI/UX",
  "Web Development",
];

export function ProjectsSection() {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const visibleProjects =
    activeCategory === "All"
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="border-b border-soft-white/8 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow={copy.projectsEyebrow}
            title={copy.projectsHeading}
            subtitle={copy.projectsSub}
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={
              locale === "en"
                ? "Filter projects by category"
                : "Saring proyek berdasarkan kategori"
            }
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              const label = category === "All" ? copy.filterAll : category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "btn-alive min-h-10 rounded-lg border px-3.5 py-2 text-xs font-semibold sm:text-sm",
                    isSelected
                      ? "border-electric bg-electric text-soft-white"
                      : "border-soft-white/12 bg-deep-navy text-muted-gray hover:border-soft-white/30 hover:text-soft-white"
                  )}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {visibleProjects.map((project, idx) => {
            const title = pickText(project.title, locale);
            const isFeaturedWide = activeCategory === "All" && idx === 0;

            return (
              <Reveal
                key={project.id}
                delay={Math.min(idx * 0.05, 0.2)}
                className={cn(isFeaturedWide && "md:col-span-2")}
              >
                <SpotlightCard
                  className={cn(
                    "group flex h-full flex-col justify-between rounded-2xl border border-soft-white/10 bg-deep-navy p-5 sm:p-6",
                    isFeaturedWide && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-8"
                  )}
                >
                  <div
                    className={cn(
                      "overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-[1.015]",
                      isFeaturedWide && "lg:col-span-6"
                    )}
                  >
                    <ProjectVisual project={project} title={title} />
                  </div>

                  <div
                    className={cn(
                      "mt-5 flex flex-1 flex-col justify-between space-y-4",
                      isFeaturedWide && "lg:col-span-6 lg:mt-0"
                    )}
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="rounded-md bg-electric/15 px-2.5 py-1 font-semibold text-electric">
                          {project.category}
                        </span>
                        <span className="font-medium text-muted-gray">
                          {project.year}
                        </span>
                      </div>

                      <p className="text-xs font-medium uppercase tracking-wider text-violet">
                        {pickText(project.featuredTag, locale)}
                      </p>

                      <h3 className="font-display text-xl font-bold text-soft-white transition-colors group-hover:text-electric sm:text-2xl">
                        {title}
                      </h3>

                      <p className="text-sm leading-relaxed text-muted-gray">
                        {pickText(project.shortDescription, locale)}
                      </p>

                      {project.disclaimer ? (
                        <p className="rounded-lg border border-violet/25 bg-midnight/70 px-3 py-2 text-xs text-muted-gray">
                          {pickText(project.disclaimer, locale)}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-4 border-t border-soft-white/10 pt-4">
                      <ul className="flex flex-wrap gap-1.5">
                        {project.tools.slice(0, 6).map((tool) => (
                          <li
                            key={tool}
                            className="rounded border border-soft-white/10 bg-midnight/80 px-2 py-0.5 text-[11px] font-medium text-soft-white/85 transition-colors hover:border-electric/45"
                          >
                            {tool}
                          </li>
                        ))}
                      </ul>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="btn-alive group/btn inline-flex min-h-10 items-center gap-2 rounded-lg border border-electric/40 bg-midnight px-4 py-2 text-sm font-semibold text-soft-white hover:bg-electric hover:text-soft-white"
                      >
                        <span>{copy.viewDetails}</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}