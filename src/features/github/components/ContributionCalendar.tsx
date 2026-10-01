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

