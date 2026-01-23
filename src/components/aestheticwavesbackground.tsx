"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Waves from "./Waves";

export const AestheticWavesBackground = () => {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Use default values during SSR to prevent hydration mismatch
  // Default to light theme colors to match initial render
  const isDark = mounted && theme === "dark";
  const lineColor = isDark ? "#fff" : "#000";
  const backgroundColor = isDark
    ? "rgba(255, 255, 255, 0.2)"
    : "rgba(0, 0, 0, 0.1)";

  return (
    <div className="relative top-0 left-0 w-full h-full pb-24 animate-pulse">
      <Waves
        className="absolute inset-0 z-0 w-full h-[10vh] cursor-none opacity-30"
        lineColor={lineColor}
        backgroundColor={backgroundColor}
        waveSpeedX={0.02}
        waveSpeedY={0.01}
        waveAmpX={40}
        waveAmpY={20}
        friction={0.9}
        tension={0.01}
        maxCursorMove={120}
        xGap={12}
        yGap={36}
      />
    </div>
  );
};
