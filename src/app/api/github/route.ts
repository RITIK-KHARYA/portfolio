import { NextRequest } from "next/server";
import { EXTERNAL_APIS } from "@/shared/constants/api";

const ONE_DAY = 60 * 60 * 24;
const CONNECT_TIMEOUT_MS = 5000;
const MAX_ATTEMPTS = 3;
const RETRY_DELAY_MS = 400;

const emptyContributions = {
  total: 0,
  data: { contributions: [] },
};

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

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const username = searchParams.get("username") || "ritik-kharya";
  const year = searchParams.get("year") || new Date().getFullYear().toString();

  if (!/^[\w-]+$/.test(username)) {
    return Response.json({ error: "Invalid username" }, { status: 400 });
  }

  if (!/^\d{4}$/.test(year)) {
    return Response.json({ error: "Invalid year" }, { status: 400 });
  }

  const url = `${EXTERNAL_APIS.GITHUB_CONTRIBUTIONS}/${username}?y=${year}`;
  let lastError: unknown;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      const res = await fetchWithTimeout(url, CONNECT_TIMEOUT_MS);

      // 4xx other than 429 will not improve on retry.
      if (!res.ok && res.status !== 429) {
        return Response.json(
          { error: "Failed to fetch activity" },
          { status: res.status }
        );
      }

      if (res.ok) {
        const data = await res.json();

        if (!data?.contributions?.length) {
          return Response.json(emptyContributions);
        }

        return Response.json({
          total: data.total?.[year] ?? 0,
          data: { contributions: data.contributions },
        });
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
  return Response.json(emptyContributions);
}
