"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const ROLES = [
  "Quality Assurance",
  "Big Data Analytics",
  "Data Science & ML",
  "Information Systems",
] as const;

export function KineticRoleBadge() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ROLES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  const currentRole = ROLES[index] ?? ROLES[0];

  return (
    <span className="inline-flex min-w-[11.5rem] items-center overflow-hidden rounded-md border border-electric/35 bg-deep-navy px-2.5 py-0.5 align-middle font-display text-xs font-semibold text-electric sm:text-sm">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={currentRole}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {currentRole}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
