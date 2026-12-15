"use client";

import dynamic from "next/dynamic";
import { PauseCircle, Sparkles } from "lucide-react";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { HeroVisualFallback } from "@/components/three/hero-visual-fallback";
import { SITE_CONFIG } from "@/config/site";
import { useWebGLSupport } from "@/hooks/use-webgl-support";
import { UI_COPY } from "@/lib/i18n";

const LazyHeroScene = dynamic(() => import("@/components/three/hero-scene"), {
  ssr: false,
  loading: () => <HeroVisualFallback />,
});

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  override state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  override render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export function HeroCanvas() {
  const { locale, motionPreference, toggleMotionPreference } = useLocale();
  const copy = UI_COPY[locale];
  const { checked, supported, reducedMotion } = useWebGLSupport();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(true);
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: coarse)");
    const updatePointer = () => setIsCoarsePointer(pointerQuery.matches);
    updatePointer();
    pointerQuery.addEventListener("change", updatePointer);

    const el = containerRef.current;
    let observer: IntersectionObserver | null = null;
    if (el) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setIsInView(entry.isIntersecting);
          }
        },
        { threshold: 0.05 }
      );
      observer.observe(el);
    }

    return () => {
      pointerQuery.removeEventListener("change", updatePointer);
      observer?.disconnect();
    };
  }, []);

  const shouldRender3D =
    checked && supported && (!reducedMotion || motionPreference === "full");

  return (
    <div
      ref={containerRef}
      className="card-interactive rounded-2xl border border-soft-white/12 bg-deep-navy/65 p-3"
    >
      <div
        className="relative h-[300px] w-full sm:h-[380px] lg:h-[470px]"
        aria-label={
          shouldRender3D
            ? copy.interactive3dLabel
            : copy.reducedMotionFallbackLabel
        }
      >
        <div
          aria-hidden="true"
          className="ambient-glow-drift pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_center,rgba(71,123,255,0.2),rgba(152,117,255,0.12)_48%,transparent_72%)] blur-xl sm:blur-2xl"
        />

        {shouldRender3D ? (
          <WebGLErrorBoundary fallback={<HeroVisualFallback />}>
            <LazyHeroScene
              isInView={isInView}
              isCoarsePointer={isCoarsePointer}
            />
          </WebGLErrorBoundary>
        ) : (
          <HeroVisualFallback />
        )}

        {shouldRender3D && !isCoarsePointer ? (
          <span className="pointer-events-none absolute top-2.5 right-2.5 rounded-full border border-soft-white/12 bg-midnight/75 px-2.5 py-1 text-[10px] font-medium tracking-wider text-muted-gray uppercase">
            {locale === "en" ? "Drag to Orbit 3D" : "Geser untuk Putar 3D"}
          </span>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-soft-white/10 px-3 pt-2.5 pb-1 text-[11px] font-medium tracking-wider text-muted-gray uppercase">
        <span>{SITE_CONFIG.brandTagline}</span>

        {checked && supported ? (
          <button
            type="button"
            onClick={toggleMotionPreference}
            className="btn-alive inline-flex min-h-9 items-center gap-1.5 rounded-full border border-electric/35 bg-midnight px-3 py-1 text-[10px] font-semibold tracking-wider text-soft-white hover:border-electric hover:bg-electric/15"
          >
            {shouldRender3D ? (
              <>
                <PauseCircle className="h-3.5 w-3.5 text-violet" aria-hidden="true" />
                <span>{locale === "en" ? "3D Live · Pause" : "3D Aktif · Jeda"}</span>
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5 text-electric" aria-hidden="true" />
                <span>
                  {locale === "en" ? "Activate Live 3D" : "Aktifkan 3D Interaktif"}
                </span>
              </>
            )}
          </button>
        ) : (
          <span className="text-electric">Big Data · QA · IS</span>
        )}
      </div>
    </div>
  );
}