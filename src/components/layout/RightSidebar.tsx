"use client";

import { memo } from "react";
import { Header } from "@/components/layout/Header";
import { ActivityCubeWrapper } from "@/components/layout/ActivityCubeWrapper";
import Footer from "@/components/footer";
import { GitHubContributionsResponse } from "@/shared/types";

interface RightSidebarProps {
  data: GitHubContributionsResponse;
}

export const RightSidebar = memo(function RightSidebar({
  data,
}: RightSidebarProps) {
  return (
    <div className="order-1 lg:order-3 lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col">
      <div className="mb-10">
        <Header />
      </div>
      {/* Horizontal Divider separating navigation from cube */}
      <div className="w-full border-t border-dashed border-gray-300 dark:border-gray-700 mb-10 transition-colors"></div>
      <div>
        <ActivityCubeWrapper data={data.data} total={data.total} />
      </div>
      <span className="mt-10 w-full flex justify-center">
        <Footer />
      </span>
    </div>
  );
});
