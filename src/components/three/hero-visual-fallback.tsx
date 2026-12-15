"use client";

import Image from "next/image";
import { useState } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { PROFILE_DATA } from "@/data/profile";
import { UI_COPY } from "@/lib/i18n";

export function HeroVisualFallback() {
  const { locale } = useLocale();
  const copy = UI_COPY[locale];
  const [tilt, setTilt] = useState({ x: 0, y: 0, glowX: 50, glowY: 40 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: -(py - 0.5) * 14,
      y: (px - 0.5) * 14,
      glowX: px * 100,
      glowY: py * 100,
    });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0, glowX: 50, glowY: 40 });

  return (
    <div
      className="group relative flex h-full w-full items-center justify-center p-4 sm:p-6"
      role="img"
      aria-label={`${PROFILE_DATA.name} — ${copy.reducedMotionFallbackLabel}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      {/* Ambient orbital halo behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle_at_center,rgba(71,123,255,0.28),rgba(152,117,255,0.16)_46%,transparent_72%)] blur-2xl"
      />

      {/* Decorative orbital rings */}
      <svg
        viewBox="0 0 420 420"
        aria-hidden="true"
        className="pointer-events-none absolute h-[96%] w-[96%] opacity-80"
      >
        <ellipse
          cx="210"
          cy="210"
          rx="192"
          ry="132"
          transform="rotate(-18 210 210)"
          fill="none"
          stroke="#477BFF"
          strokeOpacity="0.32"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="184"
          ry="118"
          transform="rotate(24 210 210)"
          fill="none"
          stroke="#9875FF"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <circle cx="52" cy="148" r="5" fill="#477BFF" />
        <circle cx="368" cy="264" r="5" fill="#9875FF" />
        <circle cx="332" cy="88" r="4" fill="#F4F6FF" fillOpacity="0.8" />
      </svg>

      {/* 3D Perspective Portrait Card */}
      <div
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="relative w-full max-w-[340px] rounded-2xl border border-electric/45 bg-midnight p-2 shadow-[0_24px_60px_-20px_rgba(71,123,255,0.5)] sm:max-w-[360px]"
      >
        <div className="relative aspect-[5/4] w-full overflow-hidden rounded-xl bg-deep-navy">
          <Image
            src={PROFILE_DATA.avatarPath}
            alt={PROFILE_DATA.name}
            fill
            priority
            sizes="(max-width: 1024px) 90vw, 380px"
            className="object-cover object-[50%_22%] transition-transform duration-500 group-hover:scale-[1.03]"
          />

          {/* Subtle dark vignette & cursor sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,11,24,0.06)_0%,rgba(8,11,24,0.08)_58%,rgba(8,11,24,0.72)_100%)]"
          />
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(280px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(244,246,255,0.22), transparent 60%)`,
            }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          <div className="absolute right-3 bottom-3 left-3 flex items-end justify-between gap-2">
            <div>
              <p className="font-display text-sm font-bold text-soft-white">
                {PROFILE_DATA.shortName}
              </p>
              <p className="text-[11px] font-medium text-soft-white/80">
                Big Data · QA · Info Systems
              </p>
            </div>
            <span className="rounded-md border border-electric/50 bg-midnight/85 px-2 py-0.5 text-[10px] font-semibold text-electric backdrop-blur-sm">
              UMN &apos;27
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}