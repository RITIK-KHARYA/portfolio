# Project Structure Guide

Welcome to the architectural overview of the portfolio repository. If you are exploring this codebase for inspiration, this guide will help you understand how the project is organized, what design patterns are followed, and how you can adopt similar practices.

## High-Level Architecture

The project is built around **Next.js 15** utilizing the **App Router** (`src/app`). We follow a modular, feature-based directory structure to separate concerns and ensure maintainability as the project grows.

```
e:\portfolio\
├── public/                 # Static assets (images, icons, etc.)
├── src/                    # Source code root
│   ├── app/                # Next.js App Router (pages, layouts, SEO)
│   ├── components/         # Reusable UI components
│   ├── features/           # Feature-specific logic and UI
│   ├── lib/                # Utility functions, schemas, and helpers
│   └── shared/             # Shared constants and global configurations
├── next.config.ts          # Next.js configuration
├── tailwind.config.ts      # Tailwind CSS configuration
└── vitest.config.ts        # Vitest configuration (Testing)
```

## Detailed Directory Breakdown

### 1. `src/app/`
This directory handles routing and server-side rendering logic.
- **`layout.tsx`**: The root layout wrapping all pages. It includes global providers (like `ThemeProvider`), global SEO metadata, and shared layout UI components (e.g., global navigation or footers).
- **`page.tsx`**: The main entry point (home page).
- **`sitemap.ts` & `robots.ts`**: Programmatic SEO configuration, dynamically generating sitemaps and search engine directives.

### 2. `src/components/`
A collection of reusable, highly modular UI components.
- **`ui/`**: Low-level, generic components (buttons, inputs, cards) built using Radix UI primitives and styled with Tailwind CSS.
- **`layout/`**: Structural components used across the app (e.g., `ThemeToggle.tsx`).
- **`animations/`**: Custom Framer Motion animations encapsulated into reusable wrappers.

### 3. `src/features/`
This directory isolates distinct domains of the application. Instead of cluttering the `components/` folder with domain-specific components, they live here.
- **Example (`src/features/calendar/`)**: Contains all logic, components, and data fetching related to the calendar scheduling feature.

### 4. `src/lib/` & `src/shared/`
- **`src/lib/`**: Contains pure utility functions, formatters, API clients, and data schemas (like JSON-LD schemas for SEO).
- **`src/shared/`**: Contains constants that are used globally, such as `metadata.ts` which acts as the single source of truth for site-wide SEO metadata.

## Design Patterns & Practices

- **Server and Client Components**: By default, components in the `app` directory are React Server Components (RSC) for better performance and smaller client bundles. Only components that require interactivity (using `useState`, `useEffect`, or event listeners) are marked with `"use client"`.
- **Styling**: Tailwind CSS is used extensively for utility-first styling. We use `clsx` and `tailwind-merge` to handle dynamic class names safely.
- **Theming**: Handled via `next-themes`. The application supports a fluid transition between Light and Dark modes without flash-of-unstyled-content (FOUC).
- **Animations**: Driven by `framer-motion`. Animations are generally extracted into wrapper components to keep the business logic clean.

## Testing Setup
We use **Vitest** coupled with **React Testing Library**. Tests are co-located next to the component they test, utilizing the `.test.tsx` extension.

---
*Feel free to use this architecture as a baseline for your own modern React applications!*
