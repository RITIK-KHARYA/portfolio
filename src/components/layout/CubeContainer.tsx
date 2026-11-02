"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { useAsciiCube } from "@/shared/hooks/useAsciiCube";

export function CubeContainer() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // resolvedTheme already accounts for the "system" setting, and unlike
  // sniffing the `dark` class off <html> it is not one render behind:
  // next-themes writes that class in an effect, so a class read during
  // render is stale and can strand the canvas on the wrong palette.
  const isDark = mounted && resolvedTheme === "dark";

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
