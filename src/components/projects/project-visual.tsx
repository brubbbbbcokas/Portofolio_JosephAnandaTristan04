import Image from "next/image";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectVisualProps {
  project: ProjectItem;
  title: string;
}

export function ProjectVisual({ project, title }: ProjectVisualProps) {
  if (project.screenshotPath) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-soft-white/10 bg-midnight">
        <Image
          src={project.screenshotPath}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-soft-white/10 bg-midnight p-4"
      aria-hidden="true"
    >
      {project.visualVariant === "ml" ? (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-medium text-muted-gray">
            <span className="rounded bg-electric/15 px-2 py-0.5 text-electric">
              Classification Benchmark
            </span>
            <span>AUC-ROC · Confusion Matrix</span>
          </div>
          <div className="grid grid-cols-5 items-end gap-2 pt-2">
            {[
              { name: "LR", h: "h-12", accent: false },
              { name: "DT", h: "h-14", accent: false },
              { name: "KNN", h: "h-13", accent: false },
              { name: "SVM", h: "h-16", accent: false },
              { name: "RF (Best)", h: "h-24", accent: true },
            ].map((bar) => (
              <div key={bar.name} className="flex flex-col items-center gap-1.5">
                <div
                  className={`w-full rounded-t-md border transition-transform duration-300 group-hover:scale-y-105 ${
                    bar.accent
                      ? "border-electric bg-electric/40 shadow-[0_0_16px_rgba(71,123,255,0.4)]"
                      : "border-soft-white/15 bg-deep-navy"
                  } ${bar.h}`}
                  style={{ transformOrigin: "bottom" }}
                />
                <span className="text-[10px] font-semibold text-muted-gray">
                  {bar.name}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-soft-white/10 pt-2 text-[10px] text-muted-gray">
            <span>EDA · Feature Selection</span>
            <span className="text-soft-white/80">Decision Support Only</span>
          </div>
        </div>
      ) : null}

      {project.visualVariant === "tableau" ? (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] text-muted-gray">
            <span className="rounded bg-violet/15 px-2 py-0.5 font-medium text-violet">
              Tableau Interactive View
            </span>
            <span>Provinces · Trend</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 py-2">
            <div className="col-span-2 rounded-lg border border-soft-white/10 bg-deep-navy p-2.5">
              <svg viewBox="0 0 180 64" className="h-16 w-full">
                <polyline
                  fill="none"
                  stroke="#477BFF"
                  strokeWidth="2.5"
                  points="6,48 38,42 70,45 102,30 134,26 168,18"
                />
                <polyline
                  fill="none"
                  stroke="#9875FF"
                  strokeDasharray="4 4"
                  strokeWidth="2"
                  points="102,30 134,22 168,12"
                />
                <circle cx="102" cy="30" r="3" fill="#477BFF" />
                <circle cx="168" cy="12" r="3.5" fill="#9875FF" className="live-dot-pulse" />
              </svg>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-soft-white/10 bg-deep-navy p-2.5">
              <span className="h-2.5 w-full rounded bg-electric/45 transition-all duration-300 group-hover:w-11/12" />
              <span className="h-2.5 w-4/5 rounded bg-violet/50 transition-all duration-300 group-hover:w-full" />
              <span className="h-2.5 w-3/5 rounded bg-soft-white/25 transition-all duration-300 group-hover:w-4/5" />
              <span className="h-2.5 w-2/3 rounded bg-electric/30" />
            </div>
          </div>
          <div className="flex justify-between border-t border-soft-white/10 pt-2 text-[10px] text-muted-gray">
            <span>Economy · Education · Demographics</span>
            <span className="text-soft-white/80">Indonesia</span>
          </div>
        </div>
      ) : null}

      {project.visualVariant === "iot" ? (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] text-muted-gray">
            <span className="inline-flex items-center gap-1.5 rounded bg-electric/15 px-2 py-0.5 font-medium text-electric">
              <span className="live-dot-pulse h-1.5 w-1.5 rounded-full bg-electric" />
              IoT Sensor Node
            </span>
            <span>Real-Time Fill Monitor</span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 py-2">
            {["Organic", "Recyclable", "Residual"].map((bin, idx) => (
              <div
                key={bin}
                className="flex flex-col justify-between rounded-lg border border-soft-white/10 bg-deep-navy p-2.5 transition-colors group-hover:border-electric/35"
              >
                <span className="text-[10px] font-semibold text-soft-white/85">
                  {bin}
                </span>
                <div className="mt-2 h-12 w-full overflow-hidden rounded bg-midnight p-1">
                  <div
                    className={`h-full rounded transition-all duration-500 ${
                      idx === 1
                        ? "w-4/5 bg-electric/60 group-hover:w-11/12"
                        : "w-1/2 bg-violet/50 group-hover:w-2/3"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between border-t border-soft-white/10 pt-2 text-[10px] text-muted-gray">
            <span>Capacity Telemetry</span>
            <span className="text-soft-white/80">Smart Sustainability</span>
          </div>
        </div>
      ) : null}

      {project.visualVariant === "uiux" ? (
        <div className="flex h-full items-center justify-between gap-3">
          <div className="flex h-full w-1/2 flex-col justify-between rounded-xl border border-soft-white/12 bg-deep-navy p-3 transition-transform duration-300 group-hover:-translate-y-0.5">
            <span className="w-fit rounded bg-violet/15 px-2 py-0.5 text-[10px] font-semibold text-violet">
              Foofunds Mobile
            </span>
            <div className="space-y-1.5">
              <div className="h-2.5 w-3/4 rounded bg-soft-white/25" />
              <div className="h-2 w-1/2 rounded bg-muted-gray/35" />
            </div>
            <div className="rounded-lg border border-electric/30 bg-electric/15 px-2 py-1.5 text-[10px] font-semibold text-soft-white">
              Donate Surplus →
            </div>
          </div>
          <div className="flex h-full w-1/2 flex-col justify-between rounded-xl border border-soft-white/10 bg-deep-navy/70 p-3 transition-transform duration-300 group-hover:translate-y-0.5">
            <span className="text-[10px] font-semibold text-muted-gray">
              Distribution Flow
            </span>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-electric" />
                <span className="h-2 w-full rounded bg-soft-white/15" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-violet" />
                <span className="h-2 w-4/5 rounded bg-soft-white/15" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-electric" />
                <span className="h-2 w-3/5 rounded bg-soft-white/15" />
              </div>
            </div>
            <span className="text-[10px] text-soft-white/80">SDG Zero Hunger</span>
          </div>
        </div>
      ) : null}

      {project.visualVariant === "ecommerce" ? (
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-center justify-between border-b border-soft-white/10 pb-2 text-[10px] text-muted-gray">
            <span className="font-semibold text-soft-white/85">Storefront Prototype</span>
            <span className="rounded bg-electric/15 px-2 py-0.5 text-electric transition-transform duration-300 group-hover:scale-105">
              Cart Ready
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2 py-2">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex flex-col justify-between rounded-lg border border-soft-white/10 bg-deep-navy p-2 transition-transform duration-300 group-hover:-translate-y-0.5"
              >
                <div className="h-10 rounded bg-midnight/90" />
                <div className="mt-2 space-y-1">
                  <div className="h-2 w-4/5 rounded bg-soft-white/25" />
                  <div className="h-1.5 w-1/2 rounded bg-electric/45" />
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between border-t border-soft-white/10 pt-2 text-[10px] text-muted-gray">
            <span>Catalog · Cart · Responsive</span>
            <span className="text-soft-white/80">Frontend Prototype</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
