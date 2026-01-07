import { Header } from "@/components/layout/Header";
import { ProjectCard } from "@/features/projects";
import { MY_PROJECTS, CLIENT_PROJECTS } from "@/features/projects";
import GitHub from "@/components/logos/github";
import { ArrowUpRight } from "lucide-react";

export default function Projects() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors p-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-[7fr_auto_3fr] gap-8">
        {/* Left Section - Empty on other pages */}
        <div className="lg:pr-8"></div>

        {/* Vertical Divider */}
        <div className="hidden lg:block">
          <div className="w-px bg-gray-300 dark:bg-gray-700 h-full transition-colors" />
        </div>

        {/* Right Section */}
        <div className="lg:pl-8">
          <div className="mb-8">
            <Header />
          </div>
          <main className="pt-4">
            <h1 className="text-4xl font-bold mb-8">projects</h1>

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
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>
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
      </div>
    </div>
  );
}
