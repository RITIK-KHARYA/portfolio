"use client";

import Image from "next/image";
import C from "./logos/c++";
import CSS from "./logos/css";
import Expressjs from "./logos/express";
import Git from "./logos/git";
import GitHub from "./logos/github";
import Hono from "./logos/hono";
import HTML5 from "./logos/html";
import JavaScript from "./logos/js";
import MagicUI from "./logos/magic";
import MongoDB from "./logos/mongodb";
import Nextjs from "./logos/next";
import Nodejs from "./logos/node";
import Prisma from "./logos/prisma";
import shadcnui from "./logos/shadcn";
import Socketio from "./logos/socket";
import Supabase from "./logos/supabase";
import TailwindCSS from "./logos/tailwind";
import ReactQuery from "./logos/tanstack";
import TypeScript from "./logos/ts";
import Turborepo from "./logos/turbo";
import { Marquee } from "./magicui/marquee";
import Vite from "./logos/vite";
import Vercel from "./logos/vercel";
import Clerk from "./logos/clerk";

const techs = [
  { name: "C++", image: C },
  { name: "Clerk", image: Clerk },
  { name: "CSS", image: CSS },
  { name: "Express", image: Expressjs },
  { name: "Git", image: Git },
  { name: "GitHub", image: GitHub },
  { name: "Hono", image: Hono },
  { name: "HTML", image: HTML5 },
  { name: "JavaScript", image: JavaScript },
  { name: "Magic UI", image: MagicUI },
  { name: "MongoDB", image: MongoDB },
  { name: "Next.js", image: Nextjs },
  { name: "Node.js", image: Nodejs },
  { name: "Prisma", image: Prisma },
  { name: "shadcn/ui", image: shadcnui },
  { name: "Socket", image: Socketio },
  { name: "Supabase", image: Supabase },
  { name: "Tailwind CSS", image: TailwindCSS },
  { name: "TanStack", image: ReactQuery },
  { name: "TypeScript", image: TypeScript },
  { name: "TurboRepo", image: Turborepo },
  { name: "Vite", image: Vite },
  { name: "Vercel", image: Vercel },
];

export default function AnimateCard() {
  const firstHalf = techs.slice(0, Math.ceil(techs.length / 2));
  const secondHalf = techs.slice(Math.ceil(techs.length / 2));

  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
      <Marquee pauseOnHover className="[--duration:30s]">
        {firstHalf.map((tech) => (
          <div
            key={tech.name}
            className="flex items-center rounded-full text-xs bg-transparent px-4 "
          >
            <tech.image />

            <span className="capitalize ml-2">{tech.name}</span>
          </div>
        ))}
      </Marquee>
      <Marquee pauseOnHover className="[--duration:30s]" reverse>
        {secondHalf.map((tech) => (
          <div key={tech.name} className="flex items-center px-4 text-xs">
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
