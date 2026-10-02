export const API_ENDPOINTS = {
  GITHUB: "/api/github",
} as const;

/**
 * Server components render without a request-scoped origin, so a relative URL
 * only works in the browser. NEXT_PUBLIC_* is inlined at build time, so the
 * deployment host has to win over it: the checked-in .env pins it to localhost
 * and that value would otherwise ship to production.
 */
function getServerBaseUrl(): string {
  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl) return `https://${vercelUrl}`;

  if (process.env.NEXT_PUBLIC_BASE_URL) return process.env.NEXT_PUBLIC_BASE_URL;

  return `http://localhost:${process.env.PORT ?? 3000}`;
}

export const API_BASE_URL = getServerBaseUrl();

export const EXTERNAL_APIS = {
  GITHUB_CONTRIBUTIONS: "https://github-contributions-api.jogruber.de/v4",
  GITHUB_REST: "https://api.github.com",
} as const;

