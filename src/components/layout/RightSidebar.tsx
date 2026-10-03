"use client";

import { memo } from "react";
import Header from "./Header";
import { ActivityCubeWrapper } from "./ActivityCubeWrapper";
import Footer from "@/components/footer";

export const RightSidebar = memo(function RightSidebar() {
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

      <div className="mt-12 lg:mt-auto">
        <ActivityCubeWrapper />
      </div>

      {/* Footer behaves like page footer on mobile */}
      <div className="mt-12 lg:my-[calc((100%-100%)/2+20px)] flex justify-center">
        <Footer />
      </div>
    </div>
  );
});
