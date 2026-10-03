import { EXTERNAL_APIS } from "@/shared/constants/api";
import { GitHubContributionsResponse } from "@/shared/types";

const ONE_DAY = 60 * 60 * 24;
const CONNECT_TIMEOUT_MS = 5000;
const MAX_ATTEMPTS = 3;
const RETRY_DELAY_MS = 400;

const emptyContributions: GitHubContributionsResponse = {
  total: 0,
  data: { contributions: [] },
};

export function isValidUsername(username: string): boolean {
  return /^[\w-]+$/.test(username);
}

export function isValidYear(year: string): boolean {
  return /^\d{4}$/.test(year);
}

/** Fetches with a hard timeout so a stalled TCP connect cannot hang the request. */
async function fetchWithTimeout(url: string, timeoutMs: number): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetch(url, {
      signal: controller.signal,
      next: { revalidate: ONE_DAY },
    });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Reads the contributions straight from the upstream API.
 *
 * Server components call this instead of the `/api/github` route: an HTTP call
 * back into the same deployment needs an absolute origin, which is wrong on
 * Vercel (the deployment URL does not serve the build that is asking for it)
 * and wrong locally (the checked-in `NEXT_PUBLIC_BASE_URL` points at :3000
 * regardless of the port dev runs on). Both cases silently degraded to an
 * empty calendar.
 */
export async function fetchContributions(
  username = "ritik-kharya",
  year = new Date().getFullYear().toString()
): Promise<GitHubContributionsResponse> {
  if (!isValidUsername(username) || !isValidYear(year)) {
    return emptyContributions;
  }

  const url = `${EXTERNAL_APIS.GITHUB_CONTRIBUTIONS}/${username}?y=${year}`;
  let lastError: unknown;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const res = await fetchWithTimeout(url, CONNECT_TIMEOUT_MS);

      // 4xx other than 429 will not improve on retry.
      if (!res.ok && res.status !== 429) {
        console.error(
          `GitHub contributions API returned ${res.status} for ${username}/${year}`
        );
        return emptyContributions;
      }

      if (res.ok) {
        const data = await res.json();

        if (!data?.contributions?.length) {
          return emptyContributions;
        }

        return {
          total: data.total?.[year] ?? 0,
          data: { contributions: data.contributions },
        };
      }
    } catch (error) {
      lastError = error;
    }

    if (attempt < MAX_ATTEMPTS) {
      await new Promise((resolve) => setTimeout(resolve, RETRY_DELAY_MS * attempt));
    }
  }

  console.error(
    `GitHub API unreachable for ${username}/${year} after ${MAX_ATTEMPTS} attempts:`,
    lastError
  );

  // The calendar is decorative, so degrade to empty instead of surfacing a 500
  // that every caller already swallows.
  return emptyContributions;
}
