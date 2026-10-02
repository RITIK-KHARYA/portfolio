import { EXTERNAL_APIS } from "@/shared/constants/api";

const ONE_HOUR = 60 * 60;
const REQUEST_TIMEOUT_MS = 5000;

/**
 * Unauthenticated GitHub REST allows 60 requests/hour per IP. Adding a token
 * (server-side only, never NEXT_PUBLIC_) raises that to 5000.
 */
function getHeaders(): HeadersInit {
  const token = process.env.GITHUB_TOKEN;

  return {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

/**
 * Fetches star counts for many repos in parallel. Repos that are missing or
 * private are omitted from the result so one failure cannot fail the batch.
 */
export async function fetchRepoStars(
  repos: string[]
): Promise<Record<string, number>> {
  const unique = Array.from(new Set(repos));
  if (!unique.length) return {};

  const results = await Promise.allSettled(
    unique.map(async (repo) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

      try {
        const res = await fetch(`${EXTERNAL_APIS.GITHUB_REST}/repos/${repo}`, {
          headers: getHeaders(),
          signal: controller.signal,
          next: { revalidate: ONE_HOUR },
        });

        // A private or missing repo 404s. Omit it entirely rather than
        // reporting 0, which would render as a real "0 stars" badge.
        if (!res.ok) return null;

        const data = await res.json();
        return [repo, data?.stargazers_count ?? 0] as const;
      } catch {
        return null;
      } finally {
        clearTimeout(timer);
      }
    })
  );

  const stars: Record<string, number> = {};

  for (const result of results) {
    if (result.status === "fulfilled" && result.value) {
      const [repo, count] = result.value;
      stars[repo] = count;
    }
  }

  return stars;
}

/** `https://github.com/RITIK-KHARYA/shadcncanvas` -> `RITIK-KHARYA/shadcncanvas` */
export function getRepoSlug(githubLink: string): string | null {
  const match = githubLink.match(/github\.com\/([^/]+)\/([^/?#]+)/);
  if (!match) return null;

  return `${match[1]}/${match[2].replace(/\.git$/, "")}`;
}