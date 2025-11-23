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
      data-cal-theme="dark"
      data-cal-config='{"layout":"month_view"}'
      className="group/cal fixed z-50 md:bottom-5 bottom-20 right-5 w-12 h-12 rounded-full hover:px-4 hover:w-auto p-2 duration-300 transition-all ease-out dark:border-white/[0.2] dark:bg-transparent bg-neutral-600 backdrop-blur-lg shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]"
    >
      <div className="flex items-center gap-2">
        <p className="group-hover/cal:block hidden duration-300 transition-all ease-out">
          Schedule Meeting
        </p>
        <CalendarDays strokeWidth={1} className="size-16" />
      </div>
    </Button>
  );
}

