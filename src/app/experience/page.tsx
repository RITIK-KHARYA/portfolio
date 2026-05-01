import { GitHubService } from "@/features/github";
import { GitHubContributionsResponse } from "@/shared/types";
import { VerticalDivider } from "@/components/layout/VerticalDivider";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { GitHubActivityProvider } from "@/components/layout/GitHubActivityProvider";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import Link from "next/link";
import { Undo2 } from "lucide-react";
import type { Metadata } from "next";
import { SITE_METADATA } from "@/shared/constants/metadata";

async function fetchData(): Promise<GitHubContributionsResponse> {
  try {
    const service = new GitHubService();
    return await service.getContributions();
  } catch (error) {
    console.error("Failed to fetch GitHub data:", error);
    return { data: { contributions: [] }, total: 0 };
  }
}

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience and work history of Ritik Kharya - internships, freelance projects, and software engineering roles. Learn about my journey in web development and fullstack engineering.",
  openGraph: {
    title: "Experience | " + SITE_METADATA.title,
    description:
      "Professional experience and work history of Ritik Kharya - internships, freelance projects, and software engineering roles.",
    url: `${SITE_METADATA.url}/experience`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Experience | " + SITE_METADATA.title,
    description:
      "Professional experience and work history of Ritik Kharya - internships, freelance projects, and software engineering roles.",
  },
  alternates: {
    canonical: `${SITE_METADATA.url}/experience`,
  },
};

export default async function Experience() {
  const data = await fetchData();
  return (
    <GitHubActivityProvider>
      <div className="min-h-screen bg-white dark:bg-neutral-950 text-black dark:text-white transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_360px] gap-12">
            {/* Left Section - Scrollable */}
            <div className="lg:h-screen lg:overflow-y-auto overscroll-contain py-12 pr-2">
              <main>
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl sm:text-3xl font-bold flex gap-x-2 mb-8 text-black dark:text-white tracking-tight inter-700">
                    <span className="text-black-400 dark:text-green-500">
                      *
                    </span>
                    Experience
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">
                    <Link href="/" className="flex items-center gap-x-2">
                      Home
                      <Undo2 size={16} />
                    </Link>
                  </p>
                </div>
                <ExperienceSection />
              </main>
            </div>

            {/* Vertical Divider */}
            <div className="hidden lg:block">
              <VerticalDivider />
            </div>

            {/* Right Section - Fixed */}
            <aside className="hidden lg:block lg:fixed lg:top-10 lg:right-[max(0.5rem,calc((100vw-80rem)/1.7))] w-[360px]">
              <RightSidebar data={data} />
            </aside>
          </div>
        </div>
      </div>
    </GitHubActivityProvider>
  );
}
