"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Code2, Cpu, Database, LineChart, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/animations/reveal";
import { useLocale } from "@/components/providers/app-providers";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { cn } from "@/lib/cn";

type StageId = "sql" | "analytics" | "ml" | "qa";

interface PipelineStage {
  readonly id: StageId;
  readonly step: string;
  readonly title: { readonly en: string; readonly id: string };
  readonly tag: string;
  readonly summary: { readonly en: string; readonly id: string };
  readonly icon: typeof Database;
}

const STAGES: readonly PipelineStage[] = [
  {
    id: "sql",
    step: "01",
    title: { en: "Database & SQL Integrity", id: "Integritas Basis Data & SQL" },
    tag: "MySQL · PostgreSQL · DDL/DML/DCL",
    summary: {
      en: "Normalized relational schemas, constraint validation, and clean query execution from lab mentoring and IS design.",
      id: "Normalisasi skema relasional, validasi constraint, dan eksekusi kueri bersih dari pengalaman asisten lab & desain SI.",
    },
    icon: Database,
  },
  {
    id: "analytics",
    step: "02",
    title: { en: "BI & Visual Storytelling", id: "BI & Visualisasi Data" },
    tag: "Tableau · Power BI · EDA",
    summary: {
      en: "Transforming regional, demographic, and operational datasets into interactive executive dashboards.",
      id: "Mengubah dataset regional, demografi, dan operasional menjadi dashboard interaktif untuk pengambilan keputusan.",
    },
    icon: LineChart,
  },
  {
    id: "ml",
    step: "03",
    title: { en: "Predictive ML Modeling", id: "Pemodelan Prediktif ML" },
    tag: "Python · Random Forest · AUC-ROC",
    summary: {
      en: "Evaluating supervised classification models with Confusion Matrix, Precision, and transparent benchmarks.",
      id: "Mengevaluasi model klasifikasi terawasi menggunakan Confusion Matrix, Presisi, dan komparasi yang terukur.",
    },
    icon: Cpu,
  },
  {
    id: "qa",
    step: "04",
    title: { en: "Enterprise QA & UAT", id: "QA Enterprise & UAT" },
    tag: "Functional · Regression · Defect Tracking",
    summary: {
      en: "Verifying workflows, approvals, timesheets, and test documentation before production deployment.",
      id: "Memvalidasi alur kerja, approval, timesheet, serta dokumentasi pengujian sebelum rilis ke produksi.",
    },
    icon: ShieldCheck,
  },
];

export function ItPipelineSection() {
  const { locale } = useLocale();
  const [activeId, setActiveId] = useState<StageId>("qa");

  return (
    <section
      aria-label={
        locale === "en"
          ? "IT & Data Quality Workflow Visualization"
          : "Visualisasi Alur Kerja TI & Kualitas Data"
      }
      className="border-b border-soft-white/8 bg-deep-navy/35 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <p className="font-editorial text-xs font-semibold uppercase tracking-[0.22em] text-electric">
                {locale === "en"
                  ? "IT Lifecycle Architecture"
                  : "Arsitektur Siklus Hidup TI"}
              </p>
              <h2 className="font-display text-2xl font-bold text-soft-white sm:text-3xl">
                {locale === "en"
                  ? "From Raw Data to Verified Production Systems."
                  : "Dari Data Mentah hingga Sistem Produksi Terverifikasi."}
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 rounded-lg border border-soft-white/10 bg-midnight/80 px-3 py-2 text-xs text-muted-gray">
              <Code2 className="h-4 w-4 text-violet" aria-hidden="true" />
              <span>
                {locale === "en"
                  ? "Interactive IT Workflow · Click any stage"
                  : "Alur Kerja TI Interaktif · Klik tahap mana saja"}
              </span>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive stage cards */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isSelected = activeId === stage.id;
              return (
                <Reveal key={stage.id} delay={idx * 0.07} variant="pop">
                  <button
                  type="button"
                  onClick={() => setActiveId(stage.id)}
                  onMouseEnter={() => setActiveId(stage.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    "btn-alive flex h-full w-full flex-col items-start rounded-2xl border p-5 text-left",
                    isSelected
                      ? "border-electric bg-deep-navy shadow-[0_14px_32px_-16px_rgba(71,123,255,0.45)]"
                      : "border-soft-white/10 bg-midnight/75 hover:border-soft-white/25"
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-electric/35 bg-electric/12 text-electric">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-xs font-bold text-muted-gray">
                      {stage.step}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-soft-white">
                    {locale === "id" ? stage.title.id : stage.title.en}
                  </h3>
                  <p className="mt-1 text-[11px] font-medium text-violet">
                    {stage.tag}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-gray">
                    {locale === "id" ? stage.summary.id : stage.summary.en}
                  </p>
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Live animated IT visual diagram panel */}
          <Reveal className="lg:col-span-5" delay={0.18} variant="pop">
            <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-soft-white/12 bg-midnight p-6">
            <div className="flex items-center justify-between border-b border-soft-white/10 pb-3 text-xs">
              <span className="font-display font-semibold text-soft-white">
                {locale === "en" ? "Live IT Telemetry Visual" : "Visual Telemetri TI"}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-electric">
                <span className="live-dot-pulse h-2 w-2 rounded-full bg-electric" />
                {activeId.toUpperCase()}
              </span>
            </div>

            <div className="my-5 flex min-h-[210px] items-center justify-center">
              {activeId === "sql" ? (
                <svg viewBox="0 0 320 180" className="w-full max-w-xs" aria-hidden="true">
                  <rect x="18" y="24" width="110" height="58" rx="10" fill="#10162B" stroke="#477BFF" strokeWidth="1.5" />
                  <text x="34" y="49" fill="#F4F6FF" fontSize="11" fontWeight="700">USERS_TBL</text>
                  <text x="34" y="67" fill="#9299AE" fontSize="9">PK · user_id</text>

                  <rect x="192" y="24" width="110" height="58" rx="10" fill="#10162B" stroke="#9875FF" strokeWidth="1.5" />
                  <text x="208" y="49" fill="#F4F6FF" fontSize="11" fontWeight="700">PROJECTS_TBL</text>
                  <text x="208" y="67" fill="#9299AE" fontSize="9">FK · owner_id</text>

                  <motion.path
                    d="M 128 53 C 160 53, 160 53, 192 53"
                    stroke="#477BFF"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                    fill="none"
                    animate={{ strokeDashoffset: [24, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  />

                  <rect x="44" y="110" width="232" height="50" rx="10" fill="#0C1124" stroke="rgba(244,246,255,0.16)" />
                  <text x="60" y="132" fill="#477BFF" fontSize="10" fontFamily="monospace">SELECT p.name, COUNT(*) FROM projects</text>
                  <text x="60" y="148" fill="#9875FF" fontSize="10" fontFamily="monospace">JOIN users ON p.owner_id = u.id;</text>
                </svg>
              ) : null}

              {activeId === "analytics" ? (
                <svg viewBox="0 0 320 180" className="w-full max-w-xs" aria-hidden="true">
                  {[35, 62, 48, 88, 72, 108].map((h, idx) => (
                    <motion.rect
                      key={idx}
                      x={28 + idx * 44}
                      y={146 - h}
                      width="24"
                      height={h}
                      rx="5"
                      fill={idx % 2 === 0 ? "rgba(71,123,255,0.35)" : "rgba(152,117,255,0.4)"}
                      stroke={idx % 2 === 0 ? "#477BFF" : "#9875FF"}
                      initial={{ scaleY: 0.4 }}
                      animate={{ scaleY: [0.85, 1, 0.9] }}
                      transition={{ repeat: Infinity, duration: 2.2, delay: idx * 0.14 }}
                      style={{ transformOrigin: "bottom" }}
                    />
                  ))}
                  <motion.polyline
                    fill="none"
                    stroke="#F4F6FF"
                    strokeWidth="2.2"
                    points="40,104 84,80 128,92 172,52 216,66 260,30"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, ease: "easeOut" }}
                  />
                </svg>
              ) : null}

              {activeId === "ml" ? (
                <svg viewBox="0 0 320 180" className="w-full max-w-xs" aria-hidden="true">
                  <line x1="65" y1="90" x2="155" y2="42" stroke="#477BFF" strokeOpacity="0.6" strokeWidth="1.6" />
                  <line x1="65" y1="90" x2="155" y2="138" stroke="#9875FF" strokeOpacity="0.6" strokeWidth="1.6" />
                  <line x1="155" y1="42" x2="255" y2="90" stroke="#477BFF" strokeOpacity="0.85" strokeWidth="2" />
                  <line x1="155" y1="138" x2="255" y2="90" stroke="#9875FF" strokeOpacity="0.85" strokeWidth="2" />

                  <circle cx="65" cy="90" r="18" fill="#10162B" stroke="#477BFF" strokeWidth="2" />
                  <text x="65" y="94" textAnchor="middle" fill="#F4F6FF" fontSize="9" fontWeight="700">EDA</text>

                  <circle cx="155" cy="42" r="18" fill="#10162B" stroke="#477BFF" strokeWidth="2" />
                  <text x="155" y="46" textAnchor="middle" fill="#F4F6FF" fontSize="9" fontWeight="700">RF</text>

                  <circle cx="155" cy="138" r="18" fill="#10162B" stroke="#9875FF" strokeWidth="2" />
                  <text x="155" y="142" textAnchor="middle" fill="#F4F6FF" fontSize="9" fontWeight="700">SVM</text>

                  <motion.circle
                    cx="255"
                    cy="90"
                    r="22"
                    fill="rgba(71,123,255,0.22)"
                    stroke="#477BFF"
                    strokeWidth="2.2"
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                  <text x="255" y="94" textAnchor="middle" fill="#F4F6FF" fontSize="9" fontWeight="700">ROC</text>
                </svg>
              ) : null}

              {activeId === "qa" ? (
                <div className="w-full space-y-2.5">
                  {[
                    "Test Scenario & Cases Prepared",
                    "Functional & Regression Verified",
                    "Workflow & Approval Validated",
                    "UAT Pre-Deployment Sign-Off",
                  ].map((stepLabel, idx) => (
                    <motion.div
                      key={stepLabel}
                      initial={{ opacity: 0.7, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: idx * 0.08 }}
                      className="flex items-center justify-between rounded-xl border border-soft-white/10 bg-deep-navy px-3.5 py-2.5 text-xs"
                    >
                      <span className="flex items-center gap-2.5 font-medium text-soft-white">
                        <CheckCircle2 className="h-4 w-4 text-electric" aria-hidden="true" />
                        {stepLabel}
                      </span>
                      <span className="rounded bg-electric/15 px-2 py-0.5 text-[10px] font-bold text-electric">
                        PASS
                      </span>
                    </motion.div>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="border-t border-soft-white/10 pt-3 text-[11px] text-muted-gray">
              {locale === "en"
                ? "Aligned with Agile & SDLC practices from UMN & Telkomsigma."
                : "Selaras dengan praktik Agile & SDLC di UMN dan Telkomsigma."}
            </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
