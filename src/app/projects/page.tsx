import { Header } from "@/components/layout/Header";
import { ProjectCard } from "@/features/projects";
import { MY_PROJECTS, CLIENT_PROJECTS } from "@/features/projects";
import GitHub from "@/components/logos/github";
import { ArrowUpRight } from "lucide-react";

export default function Projects() {
  return (
    <div className="min-h-screen bg-transparent text-white p-8 max-w-3xl mx-auto">
      <Header />
      <main>
        <h1 className="text-4xl font-bold mb-8">projects</h1>

        <div className="grid gap-8">
          {[...MY_PROJECTS, ...CLIENT_PROJECTS].map((project) => (
            <div
              key={project.name}
              className="border border-gray-800 p-6 rounded-lg hover:shadow-xl hover:border-neutral-300 transition-all duration-300 ease-in-out hover:text-orange-300"
            >
              <h2 className="text-xl font-bold mb-2 flex justify-between items-center">
                <p>{project.name}</p>
                {project.projectLink && (
                  <a
                    href={project.projectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline"
                  >
                    <ArrowUpRight />
                  </a>
                )}
              </h2>
              <p className="text-gray-300 mb-4">{project.description}</p>
              <div className="flex space-x-4 items-center justify-between">
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  <GitHub />
                </a>
                {project.status && (
                  <span className="text-sm text-yellow-400 animate-pulse">
                    {project.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
