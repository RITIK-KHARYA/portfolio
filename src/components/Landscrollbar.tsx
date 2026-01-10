"use client";

import React, { useMemo } from "react";
import { cn } from "@/lib/utils";

interface LensScrollbarProps {
  scrollProgress: number; // 0 to 1
  className?: string;
}

export function LensScrollbar({
  scrollProgress,
  className,
}: LensScrollbarProps) {
  const TOTAL_TICKS = 50;
  const ticks = useMemo(() => Array.from({ length: TOTAL_TICKS }), []);

  return (
    <div
      className={cn(
        "relative flex flex-col justify-between h-[80vh] w-24 py-4 select-none",
        className
      )}
    >
      {ticks.map((_, i) => {
        const tickPos = i / (TOTAL_TICKS - 1);
        const distance = Math.abs(scrollProgress - tickPos);

        // REVISED MATH: Sharper falloff for "Liquid" feel
        // We use an exponential decay so the center tick pops more than the others
        const strength = Math.max(0, 1 - distance * 12);
        const influence = Math.pow(strength, 3); // Power of 3 creates the sharp peak

        // Width range: 12px to 42px
        const width = 12 + 30 * influence;
        // Opacity range: 0.1 to 1.0
        const opacity = 0.1 + 0.9 * influence;

        return (
          <div key={i} className="flex items-center gap-3 h-1 w-full">
            <div
              className="h-[2px] bg-white rounded-full transition-all duration-75 ease-out will-change-[width,opacity]"
              style={{ width: `${width}px`, opacity }}
            />
            {/* Display number only for the most prominent tick */}
            {influence > 0.9 && (
              <span className="text-white font-mono text-lg font-medium animate-in fade-in duration-150">
                {Math.round(scrollProgress * 100)}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
