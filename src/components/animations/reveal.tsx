"use client";

import { animate } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type RevealVariant = "fade-up" | "pop";

interface RevealProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly delay?: number;
  readonly y?: number;
  readonly variant?: RevealVariant;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  variant = "pop",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const startScale = variant === "pop" ? (prefersReduced ? 0.985 : 0.94) : 1;
    const startY = prefersReduced ? Math.min(y, 12) : y;
    const duration = prefersReduced ? 0.42 : 0.58;

    const playReveal = () => {
      el.style.willChange = "opacity, transform";
      const controls = animate(
        el,
        {
          opacity: [0, 1],
          transform: [
            `translate3d(0, ${startY}px, 0) scale(${startScale})`,
            "translate3d(0, 0, 0) scale(1)",
          ],
        },
        {
          duration,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }
      );
      void controls.finished.then(() => {
        el.style.willChange = "auto";
      });
    };

    const rect = el.getBoundingClientRect();
    // If element is already above the current viewport (e.g. user jumped via #hash), keep visible
    if (rect.bottom <= 0) {
      el.style.opacity = "1";
      el.style.transform = "none";
      return;
    }

    // If element is already comfortably inside initial viewport on mount, reveal smoothly
    if (rect.top < window.innerHeight * 0.88) {
      playReveal();
      return;
    }

    // Below the fold: stay hidden until user scrolls down to it
    el.style.opacity = "0";
    el.style.transform = `translate3d(0, ${startY}px, 0) scale(${startScale})`;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight * 0.92) {
            playReveal();
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -56px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, y, variant]);

  return (
    <div ref={ref} className={cn(className) || undefined}>
      {children}
    </div>
  );
}
