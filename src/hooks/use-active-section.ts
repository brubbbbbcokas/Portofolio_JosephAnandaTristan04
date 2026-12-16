"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { SectionId } from "@/types/portfolio";

export function useActiveSection(
  sectionIds: readonly SectionId[],
  defaultId: SectionId
) {
  const [activeId, setActiveId] = useState<SectionId>(defaultId);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lockUntilRef = useRef<number>(0);

  const lockSection = useCallback((id: SectionId) => {
    lockUntilRef.current = Date.now() + 900;
    setActiveId(id);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || sectionIds.length === 0) return;

    let rafId = 0;

    const computeActive = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.min(1, Math.max(0, y / maxScroll)));

      if (Date.now() < lockUntilRef.current) {
        return;
      }

      if (y < 40) {
        setActiveId(sectionIds[0] ?? defaultId);
        return;
      }

      if (window.innerHeight + y >= document.documentElement.scrollHeight - 48) {
        const last = sectionIds[sectionIds.length - 1];
        if (last) setActiveId(last);
        return;
      }

      const triggerY = y + 140;
      let matched: SectionId = sectionIds[0] ?? defaultId;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + y;
        if (top <= triggerY) {
          matched = id;
        }
      }

      setActiveId(matched);
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        computeActive();
      });
    };

    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#/, "") as SectionId;
      if (sectionIds.includes(hash)) {
        lockSection(hash);
      }
    };

    computeActive();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    window.addEventListener("hashchange", onHashChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [sectionIds, defaultId, lockSection]);

  return { activeId, lockSection, scrolled, scrollProgress };
}
