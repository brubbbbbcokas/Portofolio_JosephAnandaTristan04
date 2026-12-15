"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function SpotlightCard({
  children,
  className,
  onPointerMove,
  ...props
}: SpotlightCardProps) {
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only update spotlight coordinates for mouse pointers to keep touch scrolling zero-overhead
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--spot-x", `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty("--spot-y", `${y.toFixed(1)}%`);
    onPointerMove?.(e);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className={cn("card-interactive spotlight-surface", className)}
      {...props}
    >
      {children}
    </div>
  );
}