import React from "react";
import C from "@/components/logos/c++";
import Clerk from "@/components/logos/clerk";
import CSS from "@/components/logos/css";
import Expressjs from "@/components/logos/express";
import Git from "@/components/logos/git";
import GitHub from "@/components/logos/github";
import Hono from "@/components/logos/hono";
import HTML5 from "@/components/logos/html";
import JavaScript from "@/components/logos/js";
import MagicUI from "@/components/logos/magic";
import MongoDB from "@/components/logos/mongodb";
import Nextjs from "@/components/logos/next";
import Nodejs from "@/components/logos/node";
import Prisma from "@/components/logos/prisma";
import shadcnui from "@/components/logos/shadcn";
import Socketio from "@/components/logos/socket";
import Supabase from "@/components/logos/supabase";
import TailwindCSS from "@/components/logos/tailwind";
import ReactQuery from "@/components/logos/tanstack";
import TypeScript from "@/components/logos/ts";
import Turborepo from "@/components/logos/turbo";
import Vite from "@/components/logos/vite";
import Vercel from "@/components/logos/vercel";
import { TechStackItem } from "@/shared/types";

export const TECH_STACK: TechStackItem[] = [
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
] as const;

