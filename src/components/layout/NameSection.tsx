"use client";

import { ScrambleText } from "../animations/ScrambleText";
import { ThemeToggle } from "./ThemeToggle";
import { TimeDisplay } from "./TimeDisplay";
import { MapPin, Timer } from "lucide-react";
import Image from "next/image";
import Waves from "../Waves";
import { AestheticWavesBackground } from "../aestheticwavesbackground";

export function NameSection() {
  return (
    <section className="relative mb-10">
      <AestheticWavesBackground />
      {/* Main Content Container */}
      <div className="relative z-10 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left Section: Avatar and Name */}
        <div className="flex items-center gap-2 sm:gap-4">
          <Image
            src="/avatar2.png"
            alt="Ritik Kharya avatar"
            width={100}
            height={100}
            className="rounded-lg object-cover p-2 border border-neutral-400/40 shadow-[0_0_10px_0_rgba(0,0,0,0.1)] backdrop-blur-sm bg-white dark:bg-black"
          />

          <span className="text-xl sm:text-2xl font-bold animate-fade-in text-black dark:text-neutral-200 flex flex-col items-start">
            <ThemeToggle />
            <ScrambleText text="Ritik Kharya" />
          </span>
        </div>

        {/* Right Section: Theme Toggle and Info */}
        <div className="flex flex-col items-end gap-3">
          <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
            <MapPin size={16} aria-hidden="true" />
            <span>delhi,India</span>
          </div>

          <div className="flex items-center justify-start w-full gap-1 text-sm text-gray-600 dark:text-gray-400">
            <Timer size={16} aria-hidden="true" />
            <TimeDisplay />
          </div>
        </div>
      </div>
    </section>
  );
}
