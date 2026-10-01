"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { useAsciiCube } from "@/shared/hooks/useAsciiCube";
import { cn } from "@/lib/utils";

/**
 * Cube edge as a multiple of the hero height (~650px). The hero is ~1180px
 * wide, so anything past ~1.8 makes the cube wider than the frame and it gets
 * clipped left/right as it tumbles. 1.5 keeps a deliberate bottom crop without
 * slicing the sides.
 */
const FILL = 1.5;

/**
 * Points per frame is ~6 * (2 * cubeSize / step)^2, i.e. ~1536 here. Raising
 * density is a straight trade against frame time. On-screen char pitch is
 * step * (heroHeight * FILL / (2 * cubeSize)) ~= 63px, and FONT_SIZE sits at
 * roughly a third of that so glyphs stay distinct. Move FONT_SIZE with
 * FILL/STEP or the cube turns to mush (too large) or scattered dots (too small).
 */
const STEP = 13;
const FONT_SIZE = 20;

/**
 * Vertical placement of the cube's center, as a fraction of hero height. The
 * half-edge is ~487px, so 0.3 puts the center near the top of the frame and
 * drops the upper half off-screen, leaving the lower half visible.
 */
const OFFSET_Y = 0.3;

const TOP_OPACITY = 0.1;
const BOTTOM_OPACITY = 0.28;

export function BlogHeroCube({ className }: { className?: string }) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setMounted(true);

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(query.matches);

    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // Default to light-theme colors until mounted to avoid a hydration mismatch.
  const isDark = mounted && theme === "dark";

  const canvasRef = useAsciiCube({
    cubeSize: 180,
    step: STEP,
    fontSize: FONT_SIZE,
    fill: FILL,
    perspective: 400,
    chars: " .:-=+*#%@",
    targetFps: 60,
    speed: { x: 0.0006, y: 0.0011, z: 0.0011 },
    color: isDark ? "rgba(255, 255, 255, 1)" : "rgba(0, 0, 0, 1)",
    offsetX: 0.5,
    offsetY: OFFSET_Y,
    renderScale: 2.5,
    animate: !reduceMotion,
  });

  const fade = `linear-gradient(to bottom, rgba(0,0,0,${TOP_OPACITY}), rgba(0,0,0,${BOTTOM_OPACITY}))`;

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
      style={{ maskImage: fade, WebkitMaskImage: fade }}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
