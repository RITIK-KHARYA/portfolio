"use client";

import { Marquee } from "./magicui/marquee";

export default function AnimateCard(){
    return (
      <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
        <Marquee pauseOnHover className="[--duration:20s]">
          <span>Next.js</span>
          <span>React</span>
          <span>TypeScript</span>
          <span>Tailwind CSS</span>
        </Marquee>
        <Marquee pauseOnHover={true} className="" reverse>
          <span>Honojs</span>
          <span>Node</span>
          <span>Javascript</span>
          <span>CSS</span>
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
        d
      </div>
    );
}