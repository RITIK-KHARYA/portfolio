"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import clsx from "clsx";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="fixed top-0 left-6 z-50 flex flex-col items-center select-none"
    >
      {/* Thread / Rope */}
      <div className="h-12 w-[2px] bg-neutral-400 dark:bg-neutral-600" />

      {/* Lantern */}
      <div className="origin-top transition-transform duration-300 hover:rotate-[2deg]">
        <Image
          src="/lantern.png"
          alt="Lantern theme toggle"
          width={64}
          height={96}
          priority
          style={{ width: "auto", height: "auto" }}
          className={clsx(
            "transition-all duration-300",
            theme === "dark"
              ? "drop-shadow-[0_0_18px_rgba(255,200,80,0.35)]"
              : "drop-shadow-none"
          )}
        />
      </div>
    </button>
  );
}
