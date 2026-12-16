"use client";

import { useState } from "react";
import { Download, ExternalLink, Eye, EyeOff, FileText } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { useLocale } from "@/components/providers/app-providers";
import { SectionHeader } from "@/components/ui/section-header";
import { SITE_CONFIG } from "@/config/site";
import { PROFILE_DATA } from "@/data/profile";
import { showSuccessToast } from "@/lib/alerts";
import { pickText, UI_COPY } from "@/lib/i18n";

export function ResumeSection() {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section
      id="resume"
      className="border-b border-soft-white/8 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="card-interactive rounded-2xl border border-soft-white/12 bg-deep-navy p-6 sm:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-4">
                <SectionHeader
                  eyebrow={copy.resumeEyebrow}
                  title={copy.resumeHeading}
                  subtitle={copy.resumeSub}
                />
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-gray">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-soft-white/10 bg-midnight px-2.5 py-1 text-soft-white">
                    <FileText className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                    {SITE_CONFIG.cvFilename}
                  </span>
                  <span>{pickText(PROFILE_DATA.cv.lastUpdatedLabel, locale)}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONFIG.cvPath}
                  download={SITE_CONFIG.cvFilename}
                  onClick={() => {
                    void showSuccessToast(
                      locale === "en" ? "Downloading CV" : "Mengunduh CV",
                      SITE_CONFIG.cvFilename
                    );
                  }}
                  className="btn-alive group inline-flex min-h-11 items-center gap-2 rounded-lg bg-electric px-5 py-3 text-sm font-semibold text-soft-white hover:bg-electric/90"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.downloadCv}</span>
                </a>

                <button
                  type="button"
                  aria-expanded={showPreview}
                  aria-controls="cv-pdf-preview"
                  onClick={() => setShowPreview((prev) => !prev)}
                  className="btn-alive inline-flex min-h-11 items-center gap-2 rounded-lg border border-soft-white/15 bg-midnight px-4 py-3 text-sm font-semibold text-soft-white hover:border-electric/60"
                >
                  {showPreview ? (
                    <EyeOff className="h-4 w-4 text-violet" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4 text-electric" aria-hidden="true" />
                  )}
                  <span>{showPreview ? copy.hidePreview : copy.previewPdf}</span>
                </button>

                <a
                  href={SITE_CONFIG.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-soft-white/12 px-4 py-3 text-sm font-medium text-muted-gray transition-colors hover:border-soft-white/30 hover:text-soft-white"
                >
                  <span>{copy.openNewTab}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {showPreview ? (
              <div
                id="cv-pdf-preview"
                className="mt-8 overflow-hidden rounded-xl border border-soft-white/12 bg-midnight"
              >
                <iframe
                  title="Joseph Ananda Tristan Curriculum Vitae PDF"
                  src={`${SITE_CONFIG.cvPath}#view=FitH`}
                  className="h-[440px] w-full sm:h-[580px] lg:h-[680px]"
                />
              </div>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}