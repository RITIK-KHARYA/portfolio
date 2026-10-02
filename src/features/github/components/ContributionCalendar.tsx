"use client";
import { useMemo, useState } from "react";
import { ActivityCalendar, Activity } from "react-activity-calendar";
import { GitHubData } from "@/shared/types";
import { useTheme } from "next-themes";

export function ContributionCalendar({
  data,
  total,
}: {
  data: GitHubData;
  total: number;
}) {
  const { theme } = useTheme();
  const [current, setCurrent] = useState<Activity | null>(null);

  /**
   * The library reads a two-color scale as [zero-activity, max-level] and
   * interpolates between them. These are the library's own default grayscale
   * endpoints with the pairs swapped, so the ramp runs backwards: idle days
   * render in the dominant tone and busy days recede into the background.
   *
   * Handed over as a memo because the library expands the pair in place.
   */
  const invertedTheme = useMemo(
    () => ({
      light: ["hsl(0, 0%, 26%)", "hsl(0, 0%, 92%)"],
      dark: ["hsl(0, 0%, 92%)", "hsl(0, 0%, 22%)"],
    }),
    []
  );

  const text = useMemo(() => {
    if (!current) {
      return `${total} contributions in ${new Date().getFullYear()}`;
    }
    return `${current.count} contributions on ${current.date}`;
  }, [current, total]);

  // Handle empty data for build time
  if (!data.contributions || data.contributions.length === 0) {
    return (
      <div className="flex items-center justify-center h-[200px] text-gray-500 dark:text-gray-400">
        <p className="text-sm">No contribution data available</p>
      </div>
    );
  }

  return (
    <ActivityCalendar
      data={data.contributions}
      colorScheme={theme === "dark" ? "dark" : "light"}
      theme={invertedTheme}
      totalCount={total}
      hideColorLegend={false}
      blockSize={10.1}
      eventHandlers={{
        onMouseEnter: () => (activity: Activity) => {
          setCurrent(activity);
        },
        onMouseLeave: () => () => {
          setCurrent(null);
        },
      }}
      labels={{
        totalCount: text,
      }}
      style={{ overflowX: "hidden" }}
    />
  );
}

