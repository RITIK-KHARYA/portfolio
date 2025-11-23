export const API_ENDPOINTS = {
  GITHUB: "/api/github",
} as const;

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

export const EXTERNAL_APIS = {
  GITHUB_CONTRIBUTIONS: "https://github-contributions-api.jogruber.de/v4",
} as const;

