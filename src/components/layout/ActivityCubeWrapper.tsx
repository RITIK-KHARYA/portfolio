"use client";

import { memo } from "react";
import { CubeContainer } from "./CubeContainer";
import { GitHubData } from "@/shared/types";

interface ActivityCubeWrapperProps {
  data: GitHubData;
  total: number;
}

export const ActivityCubeWrapper = memo(function ActivityCubeWrapper({ data: _data, total: _total }: ActivityCubeWrapperProps) {

  return (
    <div className="w-full lg:h-[400px] dark:bg-black bg-white rounded-lg overflow-hidden relative transition-colors">
      {/* Toggle Button */}
      {/* <button
        onClick={handleToggle}
        className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-md text-xs font-mono backdrop-blur-sm transition-all hover:scale-105 active:scale-95"
        style={{
          backgroundColor: isDark
            ? "rgba(0, 0, 0, 0.7)"
            : "rgba(255, 255, 255, 0.9)",
          color: isDark ? "#fff" : "#000",
          border: `1px solid ${isDark ? "rgba(255, 255, 255, 0.2)" : "rgba(0, 0, 0, 0.1)"}`,
        }}
        aria-label={showCalendar ? "Switch to cube view" : "Switch to calendar view"}
      >
        {showCalendar ? "🎲 Cube View" : "📅 Calendar View"}
      </button> */}

      {/* Render appropriate cube based on toggle state */}
      {/* {showCalendar ? (
        <CubeContainer />
      ) : (
        <ActivityCube data={data} total={total} />
      )} */}
      <CubeContainer />
    </div>
  );
});

