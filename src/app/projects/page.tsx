import { MY_PROJECTS, CLIENT_PROJECTS } from "@/features/projects";
import { GitHubService } from "@/features/github";
import { GitHubContributionsResponse } from "@/shared/types";
import GitHub from "@/components/logos/github";
import { ArrowUpRight, Undo2 } from "lucide-react";
import { VerticalDivider } from "@/components/layout/VerticalDivider";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { GitHubActivityProvider } from "@/components/layout/GitHubActivityProvider";
import Link from "next/link";
import type { Metadata } from "next";
import { SITE_METADATA } from "@/shared/constants/metadata";
import { getItemListSchema } from "@/lib/schemas";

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
  title: "Projects",
  description:
    "Explore projects by Ritik Kharya - fullstack web applications built with Next.js, React, TypeScript, and modern web technologies. Open source projects and client work showcasing software engineering skills.",
  openGraph: {
    title: "Projects | " + SITE_METADATA.title,
    description:
      "Explore projects by Ritik Kharya - fullstack web applications built with Next.js, React, TypeScript, and modern web technologies.",
    url: `${SITE_METADATA.url}/projects`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | " + SITE_METADATA.title,
    description:
      "Explore projects by Ritik Kharya - fullstack web applications built with Next.js, React, TypeScript, and modern web technologies.",
  },
  alternates: {
    canonical: `${SITE_METADATA.url}/projects`,
  },
};

export default async function Projects() {
  const data = await fetchData();
  const allProjects = [...MY_PROJECTS, ...CLIENT_PROJECTS];

  const itemListSchema = getItemListSchema(
    allProjects.map((project) => ({
      name: project.name,
      description: project.description,
      url: project.projectLink,
    }))
  );

  return (
    <GitHubActivityProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <div className="min-h-screen bg-white dark:bg-neutral-950 text-black dark:text-white transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_360px] gap-12">
            {/* Left Section - Scrollable */}
            <div className="lg:h-screen lg:overflow-y-auto overscroll-contain py-12 pr-2">
              <main>
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl sm:text-3xl font-bold flex gap-x-2 mb-8 text-black dark:text-white tracking-tight inter-700">
                    <span className="text-black-400 dark:text-green-500">*</span>
                    Projects
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">
                    <Link href="/" className="flex items-center gap-x-2" prefetch>
                      Home
                      <Undo2 size={16} />
                    </Link>
                  </p>
                </div>

                <div className="grid gap-4">
                  {allProjects.map((project) => (
                    <div
                      key={project.name}
                      className="
                        group relative rounded-xl p-5 overflow-hidden
                        bg-gradient-to-b from-neutral-900 to-neutral-950
                        border border-neutral-800/70
                        shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_12px_32px_rgba(0,0,0,0.6)]
                        hover:border-neutral-700
                        hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_48px_rgba(0,0,0,0.75)]
                        transition-all duration-300
                      "
                    >
                      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10" />

                      <div className="mb-2 flex items-start justify-between gap-3">
                        <h2 className="text-base font-semibold tracking-tight text-neutral-100">
                          {project.name}
                        </h2>
                        {project.projectLink && (
                          <a
                            href={project.projectLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-neutral-400 hover:text-neutral-100 transition"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>

                      <p className="mb-4 text-sm leading-relaxed text-neutral-400">
                        {project.description}
                      </p>

                      <div className="flex items-center justify-between border-t border-neutral-800/60 pt-4">
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-neutral-400 hover:text-neutral-100 transition"
                        >
                          <GitHub className="h-4 w-4" />
                        </a>
                        {project.status && (
                          <span className="text-[11px] font-medium uppercase tracking-wide text-orange-400">
                            {project.status}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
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
