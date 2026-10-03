"use client";

import { memo } from "react";
import { CubeContainer } from "./CubeContainer";

export const ActivityCubeWrapper = memo(function ActivityCubeWrapper() {
  return (
    <div className="w-full lg:h-[400px] dark:bg-black bg-white rounded-lg overflow-hidden relative transition-colors">
      <CubeContainer />
    </div>
  );
});
