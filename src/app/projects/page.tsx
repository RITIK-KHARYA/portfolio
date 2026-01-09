import { ProjectCard } from "@/features/projects";
import { MY_PROJECTS, CLIENT_PROJECTS } from "@/features/projects";
import { GitHubService } from "@/features/github";
import { GitHubContributionsResponse } from "@/shared/types";
import GitHub from "@/components/logos/github";
import { ArrowUpRight } from "lucide-react";
import { VerticalDivider } from "@/components/layout/VerticalDivider";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { GitHubActivityProvider } from "@/components/layout/GitHubActivityProvider";
import Link from "next/link";
import { Undo2 } from "lucide-react";

async function fetchData(): Promise<GitHubContributionsResponse> {
  try {
    const service = new GitHubService();
    return await service.getContributions();
  } catch (error) {
    console.error("Failed to fetch GitHub data:", error);
    return { data: { contributions: [] }, total: 0 };
  }
}

export default async function Projects() {
  const data = await fetchData();
  return (
    <GitHubActivityProvider>
      <div className="min-h-screen bg-white dark:bg-neutral-950 text-black dark:text-white transition-colors">
        <div className="max-w-7xl mx-auto px-6 sm:px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[7fr_auto_3fr] gap-12">
            {/* Left Section - Scrollable with all content */}
            <div className="lg:pr-12 order-2 lg:order-1 lg:h-screen lg:overflow-y-auto max-w-full">
              <main className="pt-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl sm:text-3xl font-bold flex gap-x-2 mb-8 text-black dark:text-white tracking-tight inter-700">
                    <span className="text-black-400 dark:text-green-500">
                      *
                    </span>
                    Projects
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">
                    <Link href="/" className="flex items-center gap-x-2">
                      Home
                      <Undo2 size={16} />
                    </Link>
                  </p>
                </div>

                <div className="grid gap-8">
                  {[...MY_PROJECTS, ...CLIENT_PROJECTS].map((project) => (
                    <div
                      key={project.name}
                      className="border border-gray-300 dark:border-gray-700 p-6 rounded-lg hover:shadow-md dark:hover:shadow-none hover:border-gray-400 dark:hover:border-gray-600 transition-all duration-300 ease-in-out bg-white dark:bg-black"
                    >
                      <h2 className="text-xl font-bold mb-2 flex justify-between items-center">
                        <p>{project.name}</p>
                        {project.projectLink && (
                          <a
                            href={project.projectLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 dark:text-blue-400 hover:underline"
                          >
                            <ArrowUpRight />
                          </a>
                        )}
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        {project.description}
                      </p>
                      <div className="flex space-x-4 items-center justify-between">
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white transition"
                        >
                          <GitHub />
                        </a>
                        {project.status && (
                          <span className="text-sm text-orange-500 dark:text-orange-400 animate-pulse">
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
            <div
              className="hidden lg:block order-2"
              style={{ minHeight: "100vh" }}
            >
              <VerticalDivider />
            </div>

            {/* Right Section - Fixed */}
            <RightSidebar data={data} />
          </div>
        </div>
      </div>
    </GitHubActivityProvider>
  );
}
