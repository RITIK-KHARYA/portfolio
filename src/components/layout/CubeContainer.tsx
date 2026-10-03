"use client";

import { useTheme } from "next-themes";
import { useAsciiCube } from "@/shared/hooks/useAsciiCube";

export function CubeContainer() {
  const { theme } = useTheme();

  const isDark =
    theme === "dark" ||
    (typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark"));

  const canvasRef = useAsciiCube({
    chars: " .:-=+*#%@",
    cubeSize: 100,
    step: 22,
    fontSize: 10,
    zoom: 1,
    perspective: 400,
    targetFps: 60,
    speed: { x: 0.001, y: 0.0019, z: 0.0019 },
    background: isDark ? "#0a0a0a" : "#ffffff",
    color: isDark ? "rgba(255, 255, 255, 1)" : "rgba(0, 0, 0, 1)",
  });

  return (
    <div className="w-full lg:h-[400px] dark:bg-neutral-950 rounded-lg overflow-hidden relative transition-colors">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
