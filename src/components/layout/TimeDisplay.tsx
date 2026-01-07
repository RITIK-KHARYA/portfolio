"use client";

import { useTime } from "@/shared/hooks/useTime";

export function TimeDisplay() {
  const time = useTime();
  return <span>{time}</span>;
}





