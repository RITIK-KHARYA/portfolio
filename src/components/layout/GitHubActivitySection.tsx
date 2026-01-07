"use client";

import { ContributionCalendar } from "@/features/github";
import { useGitHubActivity } from "./GitHubActivityProvider";
import { GitHubData } from "@/shared/types";

interface GitHubActivitySectionProps {
  data: GitHubData;
  total: number;
}

export function GitHubActivitySection({ data, total }: GitHubActivitySectionProps) {
  const { showCalendar } = useGitHubActivity();

  // Only render calendar when toggled
  if (!showCalendar) return null;

  return (
    <section className="mb-14 max-w-full overflow-hidden">
      <ContributionCalendar data={data} total={total} />
    </section>
  );
}

