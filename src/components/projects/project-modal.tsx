"use client";

import { useEffect, useRef } from "react";
import { AlertTriangle, ExternalLink, FolderGit2, Info, X } from "lucide-react";
import { useLocale } from "@/components/providers/app-providers";
import { ProjectVisual } from "@/components/projects/project-visual";
import { pickList, pickText, UI_COPY } from "@/lib/i18n";
import { isSafeExternalUrl } from "@/lib/sanitize";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
        closeBtnRef.current?.focus();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    // Light-dismiss fallback for browsers without native closedby="any"
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("close", handleClose);
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dialog.addEventListener("pointerdown", handlePointerDown);
      dialog.addEventListener("pointerup", handlePointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [onClose]);

  const title = project ? pickText(project.title, locale) : "";
  const validRepo =
    project?.repoUrl && isSafeExternalUrl(project.repoUrl)
      ? project.repoUrl
      : null;
  const validDemo =
    project?.demoUrl && isSafeExternalUrl(project.demoUrl)
      ? project.demoUrl
      : null;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="project-modal-title"
      className="m-auto max-h-[88dvh] w-[min(94vw,48rem)] overflow-y-auto rounded-2xl border border-soft-white/15 bg-deep-navy p-0 text-soft-white shadow-2xl"
    >
      {project ? (
        <div className="space-y-6 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-soft-white/10 pb-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-md bg-electric/15 px-2.5 py-1 font-semibold text-electric">
                  {project.category}
                </span>
                <span className="rounded-md border border-soft-white/12 bg-midnight px-2.5 py-1 text-muted-gray">
                  {project.year}
                </span>
              </div>
              <h1
                id="project-modal-title"
                className="font-display text-2xl font-bold text-soft-white sm:text-3xl"
              >
                {title}
              </h1>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={copy.closeModal}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-soft-white/15 bg-midnight text-muted-gray transition-colors hover:border-electric/50 hover:text-soft-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <ProjectVisual project={project} title={title} />

          {project.disclaimer ? (
            <div className="flex items-start gap-3 rounded-xl border border-violet/35 bg-violet/10 p-4 text-sm text-soft-white">
              <AlertTriangle
                className="mt-0.5 h-5 w-5 shrink-0 text-violet"
                aria-hidden="true"
              />
              <p>{pickText(project.disclaimer, locale)}</p>
            </div>
          ) : null}

          <div className="grid gap-6 sm:grid-cols-2">
            <section className="space-y-2 rounded-xl border border-soft-white/10 bg-midnight/70 p-4">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-electric">
                {copy.problemLabel}
              </h2>
              <p className="text-sm leading-relaxed text-muted-gray">
                {pickText(project.problemStatement, locale)}
              </p>
            </section>

            <section className="space-y-2 rounded-xl border border-soft-white/10 bg-midnight/70 p-4">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-violet">
                {copy.objectivesLabel}
              </h2>
              <ul className="list-disc space-y-1.5 pl-4 text-sm text-muted-gray">
                {pickList(project.objectives, locale).map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="space-y-2.5">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-soft-white">
              {copy.methodologyLabel}
            </h2>
            <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-gray">
              {pickList(project.methodology, locale).map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-soft-white">
              {copy.outcomesLabel}
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-soft-white/90">
              {pickList(project.outcomes, locale).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="space-y-2.5">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-soft-white">
              {copy.toolsLabel}
            </h2>
            <ul className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-md border border-soft-white/12 bg-midnight px-2.5 py-1 text-xs font-medium text-soft-white/90"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </section>

          <div className="border-t border-soft-white/10 pt-5">
            {validRepo || validDemo ? (
              <div className="flex flex-wrap gap-3">
                {validRepo ? (
                  <a
                    href={validRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-soft-white/15 bg-midnight px-4 py-2 text-sm font-semibold text-soft-white hover:border-electric"
                  >
                    <FolderGit2 className="h-4 w-4 text-electric" aria-hidden="true" />
                    <span>Repository</span>
                  </a>
                ) : null}
                {validDemo ? (
                  <a
                    href={validDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-electric px-4 py-2 text-sm font-semibold text-soft-white hover:bg-electric/90"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                ) : null}
              </div>
            ) : (
              <p className="flex items-center gap-2 rounded-lg border border-soft-white/10 bg-midnight/60 px-3.5 py-2.5 text-xs text-muted-gray">
                <Info className="h-4 w-4 shrink-0 text-electric" aria-hidden="true" />
                <span>{copy.linksPlaceholder}</span>
              </p>
            )}
          </div>
        </div>
      ) : null}
    </dialog>
  );
}