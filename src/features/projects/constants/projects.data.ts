import { Project } from "@/shared/types";

export type ProjectGroup = "My Work" | "Client Work" | "Open Source";

export const MY_PROJECTS: Project[] = [
  {
    name: "Shadcncanvas",
    description:
      "Visual builder for shadcn/ui. Drag components onto an infinite canvas, wire them together with typed edges, validate with Zod, then export production-ready React code or a full project ZIP.",
    githubLink: "https://github.com/RITIK-KHARYA/shadcncanvas",
    projectLink: "https://shadcncanvas.vercel.app",
    featured: true,
  },
  {
    name: "Leafra",
    description:
      "Retrieval-augmented generation system for PDFs. Upload a document, ask questions in a chat, and get answers grounded in the source using vector search over Pinecone with LangChain, BullMQ workers and streamed responses.",
    githubLink: "https://github.com/RITIK-KHARYA/leafra",
    projectLink: "https://leafra-eight.vercel.app",
    featured: true,
  },
  {
    name: "GoBouncer",
    description:
      "Self-hosted rate limiting API written in Go and backed by Redis. Sliding window and GCRA algorithms, named policies, multi-dimensional limits (IP, user, route), fail-open behaviour and Prometheus metrics.",
    githubLink: "https://github.com/RITIK-KHARYA/gobouncer",
    featured: true,
  },
  {
    name: "GoBouncer SDK",
    description:
      "Drop-in Node and Python SDK for GoBouncer. Middleware for Express, Hono, Fastify, Koa, Elysia and Next.js, standard rate limit headers, key helpers and 429 handling with Retry-After.",
    githubLink: "https://github.com/RITIK-KHARYA/gobouncer-package",
    featured: true,
  },
  {
    name: "Dotty",
    description:
      "ASCII art generator that converts images and video into text art. Go engine with stacked octave noise and per-mode palettes, wrapped in a React frontend.",
    githubLink: "https://github.com/RITIK-KHARYA/dotty",
  },
  {
    name: "go-code-chunk",
    description:
      "Go library for semantic code chunking. Parses source into an AST with tree-sitter and splits it into context-rich chunks carrying enclosing scope, siblings and imports, for LLM embeddings and RAG pipelines.",
    githubLink: "https://github.com/RITIK-KHARYA/go-code-chunk",
    status: "in progress",
  },
  {
    name: "Diarycover",
    description:
      "A microblogging website which allows you to share your thoughts and connect with people around world",
    githubLink: "https://github.com/RITIK-KHARYA/diary",
    projectLink: "https://diarycover.vercel.app",
  },
  {
    name: "Plura",
    description:
      "Plura creates AI agents to automate tasks and interact consistently across platforms.",
    githubLink: "https://github.com/ritik-kharya/plura",
    projectLink: "https://Plura.pro",
    status: "contribution",
  },
  {
    name: "Plura Docs",
    description:
      "Documentation site and API reference for Plura and its SDKs.",
    githubLink: "https://github.com/plura-ai/docs",
    projectLink: "https://docs.plura.pro",
    status: "contribution",
  },
] as const;

export const CLIENT_PROJECTS: Project[] = [
  {
    name: "Youthspire",
    description:
      "A community platform tailored for young individuals passionate about Web3 and Blockchain technologies.",
    githubLink: "https://github.com/ritik-kharya/youthspire",
    projectLink: "https://youthspire.in",
    featured: true,
  },
] as const;

export const OPEN_SOURCE_PROJECTS: Project[] = [
  {
    name: "Akash Network Website",
    description:
      "Contributor to the marketing website of Akash Network, an open source decentralized cloud marketplace. Built with Astro and shipped as pull requests against the upstream repository.",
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