"use client";
import { useMemo, useState } from "react";
import { ActivityCalendar, Activity } from "react-activity-calendar";
import { GitHubData } from "@/shared/types";

export function ContributionCalendar({
  data,
  total,
}: {
  data: GitHubData;
  total: number;
}) {
  const [current, setCurrent] = useState<Activity | null>(null);
  const text = useMemo(() => {
    if (!current) {
      return `${total} contributions in 2025`;
    }
    return `${current.count} contributions on ${current.date}`;
  }, [current, total]);

  return (
    <ActivityCalendar
      data={data.contributions}
      colorScheme="dark"
      totalCount={total}
      hideColorLegend={false}
      blockSize={9}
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

