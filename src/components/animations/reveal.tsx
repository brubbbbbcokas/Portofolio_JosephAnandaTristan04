"use client";

import { animate } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { useLocale } from "@/components/providers/app-providers";
import { cn } from "@/lib/cn";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className, delay = 0, y = 18 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { motionPreference } = useLocale();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion =
      motionPreference !== "full" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      return;
    }

    el.style.opacity = "0";
    el.style.transform = `translate3d(0, ${y}px, 0)`;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            animate(
              el,
              {
                opacity: [0, 1],
                transform: [`translate3d(0, ${y}px, 0)`, "translate3d(0, 0, 0)"],
              },
              { duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] }
            );
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, y, motionPreference]);

  return (
    <div ref={ref} className={cn(className) || undefined}>
      {children}
    </div>
  );
}