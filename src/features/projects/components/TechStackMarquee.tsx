"use client";

import { Marquee } from "@/components/magicui/marquee";
import { TECH_STACK } from "../constants/tech-stack.data";

export function TechStackMarquee() {
  const firstHalf = TECH_STACK.slice(0, Math.ceil(TECH_STACK.length / 2));
  const secondHalf = TECH_STACK.slice(Math.ceil(TECH_STACK.length / 2));

  return (
    <div className="relative flex w-full max-w-full flex-col items-center justify-center overflow-hidden">
      <Marquee pauseOnHover className="[--duration:30s]">
        {firstHalf.map((tech) => (
          <div
            key={tech.name}
            className="flex items-center rounded-full text-xs bg-transparent px-4 text-gray-700 dark:text-gray-300"
          >
            <tech.image />
            <span className="capitalize ml-2">{tech.name}</span>
          </div>
        ))}
      </Marquee>
      <Marquee pauseOnHover className="[--duration:30s]" reverse>
        {secondHalf.map((tech) => (
          <div
            key={tech.name}
            className="flex items-center px-4 text-xs text-gray-700 dark:text-gray-300"
          >
            <tech.image />
            <span className="capitalize ml-2">{tech.name}</span>
          </div>
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
    </div>
  );
}
