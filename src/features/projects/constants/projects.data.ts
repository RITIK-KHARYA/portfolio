import { Project } from "@/shared/types";

export type ProjectGroup = "My Work" | "Client Work" | "Open Source";

export const MY_PROJECTS: Project[] = [
  {
    name: "Shadcncanvas",
    description:
      "Drag-and-drop visual builder for shadcn/ui. Wire components on a canvas and export production-ready React.",
    githubLink: "https://github.com/RITIK-KHARYA/shadcncanvas",
    projectLink: "https://shadcncanvas.vercel.app",
    featured: true,
  },
  {
    name: "Leafra",
    description:
      "Chat with your PDFs. RAG pipeline over vector search, with grounded answers.",
    githubLink: "https://github.com/RITIK-KHARYA/leafra",
    projectLink: "https://leafra-eight.vercel.app",
    featured: true,
  },
  {
    name: "GoBouncer",
    description:
      "Self-hosted rate limiting API in Go and Redis. Sliding window, GCRA, Prometheus metrics.",
    githubLink: "https://github.com/RITIK-KHARYA/gobouncer",
    featured: true,
  },
  {
    name: "GoBouncer SDK",
    description:
      "Drop-in Node and Python SDK. Middleware for Express, Hono, Fastify, Koa, Elysia.",
    githubLink: "https://github.com/RITIK-KHARYA/gobouncer-package",
    featured: true,
  },
  {
    name: "Dotty",
    description:
      "Turns images and video into ASCII art. Go engine, React frontend.",
    githubLink: "https://github.com/RITIK-KHARYA/dotty",
  },
  {
    name: "go-code-chunk",
    description:
      "Semantic code chunking in Go. Tree-sitter AST chunks built for LLM context.",
    githubLink: "https://github.com/RITIK-KHARYA/go-code-chunk",
    status: "in progress",
  },
  {
    name: "Diarycover",
    description: "Microblogging site to share thoughts and connect with people.",
    githubLink: "https://github.com/RITIK-KHARYA/diary",
    projectLink: "https://diarycover.vercel.app",
  },
  {
    name: "Plura",
    description: "AI agents that automate tasks and interact across platforms.",
    githubLink: "https://github.com/ritik-kharya/plura",
    projectLink: "https://Plura.pro",
    status: "contribution",
  },
  {
    name: "Plura Docs",
    description: "Documentation site and API reference for Plura and its SDKs.",
    githubLink: "https://github.com/plura-ai/docs",
    projectLink: "https://docs.plura.pro",
    status: "contribution",
  },
] as const;

export const CLIENT_PROJECTS: Project[] = [
  {
    name: "Youthspire",
    description:
      "Community platform for young builders interested in Web3 and blockchain.",
    githubLink: "https://github.com/ritik-kharya/youthspire",
    projectLink: "https://youthspire.in",
    featured: true,
  },
] as const;

export const OPEN_SOURCE_PROJECTS: Project[] = [
  {
    name: "Akash Network Website",
    description:
      "Contributor to the marketing site of Akash Network, an open source cloud marketplace.",
    githubLink: "https://github.com/akash-network/website",
    projectLink: "https://akash.network",
    status: "contribution",
    featured: true,
  },
] as const;

export const FEATURED_PROJECTS: Record<ProjectGroup, Project[]> = {
  "My Work": MY_PROJECTS.filter((project) => project.featured),
  "Client Work": CLIENT_PROJECTS.filter((project) => project.featured),
  "Open Source": OPEN_SOURCE_PROJECTS.filter((project) => project.featured),
};