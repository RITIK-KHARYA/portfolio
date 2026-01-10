"use client";

import { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { CalendarDays } from "lucide-react";
import { useTheme } from "next-themes";

const CAL_NAMESPACE = "ritikkk";

export function ScheduleCallButton() {
  const { theme } = useTheme();
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: CAL_NAMESPACE });
      cal("ui", {
        hideEventTypeDetails: false,
        layout: "month_view",
        theme: theme === "light" ? "light" : "dark",
      });
    })();
  }, [theme]);
  return (
    <Button
      data-cal-namespace={CAL_NAMESPACE}
      data-cal-link={CAL_NAMESPACE}
      data-cal-theme={theme === "dark" ? "dark" : "light"}
      data-cal-config='{"layout":"month_view"}'
      className="group/cal fixed z-50 md:bottom-5 bottom-20 right-5 w-12 h-12 rounded-full hover:px-4 hover:w-auto p-2 duration-300 transition-all ease-out border border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white backdrop-blur-lg shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] hover:bg-gray-50 dark:hover:bg-gray-900"
    >
      <div className="flex items-center gap-2">
        <p className="group-hover/cal:block hidden duration-300 transition-all ease-out text-black dark:text-white">
          Schedule Meeting
        </p>
        <CalendarDays
          strokeWidth={1}
          className="size-16 text-black dark:text-white"
        />
      </div>
    </Button>
  );
}
