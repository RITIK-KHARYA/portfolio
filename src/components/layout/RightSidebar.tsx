"use client";

import { memo } from "react";
import { GitHubContributionsResponse } from "@/shared/types";
import Header from "./Header";
import { ActivityCubeWrapper } from "./ActivityCubeWrapper";
import Footer from "@/components/footer";

interface RightSidebarProps {
  data: GitHubContributionsResponse;
} 

export const RightSidebar = memo(function RightSidebar({
  data,
}: RightSidebarProps) {
  return (
    <div
      className="
        order-5
        lg:order-3
        lg:sticky lg:top-0 lg:h-screen
        flex flex-col
      "
    >
      {/* Hide header on mobile if not needed */}
      <div className="hidden lg:block">
        <Header />
      </div>

      {/* Divider only on desktop */}
      <div className="hidden lg:block w-full border-t border-dashed border-gray-300 dark:border-gray-700" />

      <div className="mt-12 lg:mt-auto">
        <ActivityCubeWrapper data={data.data} total={data.total} />
      </div>

      {/* Footer behaves like page footer on mobile */}
      <div className="mt-12 lg:my-[calc((100%-100%)/2+20px)] flex justify-center">
        <Footer />
      </div>
    </div>
  );
});
