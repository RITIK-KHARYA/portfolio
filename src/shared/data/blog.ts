import { BlogPost } from "@/shared/types";

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "beyond-the-code-web-dev-confession",
    title: "Beyond the code: A web dev confession",
    description:
      "No hopes, totally delusional, no friend circle inclined toward tech — starting a career in a 3-tier college. How did this still make him land his first internship, first freelance work, and first gig?",
    slug: "beyond-the-code-web-dev-confession",
    createdAt: "2025-01-15",
    content: `# Beyond the code: A web dev confession

No hopes, totally delusional, no friend circle inclined toward tech — starting a career in a 3-tier college.
How did this still make him land his first internship, first freelance work, and first gig?

Wandering, asking, doubting, practicing, and talking to myself — from nightmare to reality.

## How It Started

In my first year, I jumped into HTML, CSS, and JS.
And that's where I entered the biggest trap of all —

**Tutorial Hell.**

I kept watching videos, copying the same code, typing the same syntax, and relying heavily on AI to fix errors I didn't even try to understand.
All I wanted was to finish a project and call myself a "developer."

But this came with a price.
A price of 6+ months of confusion and stagnation.

## Mistakes I Made (Don't repeat them — or fix them if you already did):

- **Falling into endless tutorial hell** — worst phase ever.

- **Copying others' code without context** (felt smart, learned nothing).

- **Not understanding errors** — just patching them with AI.

- **Using AI for every tiny thing** instead of thinking.

- **Sticking to others' comfort zones** (frameworks/languages they prefer).

- **Believing I knew React** when I didn't even know the basics.

- **Ignoring DSA** — it's not compulsory, but basic DSA shapes your logic.
  (Learn it for yourself, not for interviews.)

## What I Learned

Web dev is not about finishing tutorials.
It's about struggling, breaking things, fixing them, reading docs, making your own logic, and thinking independently.

And once I stopped being afraid of errors and started understanding what I was doing — everything changed.

**Internship. Freelance. First client.**
All followed naturally.

## Tips That Will Help

- **Follow the old method of learning** — read docs, practice, understand.

- **Use AI for learning, not as a labour tool** — let it teach you, not do the work.

- **Follow documentation** — it's your best friend.

- **Build a circle of friends or even rivals** that push you beyond limits (online/offline).

- **Build connections** (join hackathons / get your hands dirty).

- **Fake it till you make it**
  (Not for everyone — but if you're good at this, share your work and build your network).

If you're stuck right now — trust me, I've been there.
Keep going. But stop repeating the mistakes I made.`,
  },
  {
    id: "chunking-code-for-ai",
    title: "Chunking Code for AI: Building Context-Aware Systems",
    description:
      "How to parse, extract, and chunk code into meaningful pieces that AI can understand without loading entire 5000-line files.",
    slug: "chunking-code-for-ai",
    createdAt: "2026-9-21",
    content: `# Chunking Code for AI: Building Context-Aware Systems

## The Problem

AI loves context. But what happens when you have a 5000 line codebase and just need to fix a simple spelling mistake? Loading the entire file into AI just to fix one tiny error is inefficient.

We need a smarter way: **chunking code into small, meaningful, contextual pieces** that AI can work with.

## The Pipeline

INPUT
  |
  v
filepath + source code
  |
  v
PARSER
  |
  v
AST tree
  |
  v
EXTRACT
  |
  v
functions/classes/types/imports
  |
  v
SCOPE TREE
  |
  v
semantic relationships
  |
  v
CHUNKING
  |
  v
small meaningful chunks
  |
  v
CONTEXT
  |
  v
scope + siblings + imports
  |
  v
contextualizedText

## The Flow We Use

Tree-sitter
  |
  v
AST
  |
  v
extract entities
  |
  v
build relationships
  |
  v
split code
  |
  v
add context

## What We Extract

ExtractedEntity
    |
    +-- type
    +-- name
    +-- signature
    +-- docstring
    +-- byteRange
    +-- lineRange
    +-- parent
    +-- node

## Key Insights

1. **AI needs context, but not ALL the context** - Just enough to understand the code it is working with
2. **Chunking = Smart filtering** - Break code into functions, classes, types, imports
3. **Semantic relationships matter** - Understand how pieces connect
4. **Scope is everything** - A chunk without its scope is useless

## The Challenge

The real question: **How do we give AI the context it needs without overwhelming it?**

For a 5000-line file, we do not need to load everything. We just need:
- The specific function or class being modified
- Its immediate scope (parent, siblings)
- Relevant imports
- Type information

This way, AI can fix that spelling mistake without reading through thousands of irrelevant lines.

## What I am Building

A system that:
1. Parses code using Tree-sitter
2. Extracts entities (functions, classes, types, imports)
3. Builds a scope tree with semantic relationships
4. Chunks code into small, meaningful pieces
5. Adds just the right amount of context

The result: **contextualizedText** - code chunks that AI can actually understand and work with efficiently.

## Thoughts and Questions

- AI loves context, but there is such a thing as too much context
- For massive files, we need smart filtering, not brute force
- The key is understanding semantic relationships, not just lines of code
- What is the minimum viable context for AI to be useful?

---

*This is a work in progress. More to come as I build and test this system.*
`,
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getAllBlogPosts(): BlogPost[] {
  return BLOG_POSTS;
}
