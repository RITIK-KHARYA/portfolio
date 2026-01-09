import { MoveUpRight, GithubIcon } from "lucide-react";
import { Project } from "@/shared/types";

interface ProjectCardProps extends Project {}

export function ProjectCard({
  name,
  description,
  githubLink,
  projectLink,
  status,
}: ProjectCardProps) {
  return (
    <div className="w-[22rem] h-48 border bg-white dark:bg-black border-gray-300 dark:border-gray-700 relative rounded-md p-4 shadow-sm dark:shadow-none transition hover:shadow-md dark:hover:border-gray-600 group">
      {[
        "top-0 left-0",
        "top-0 right-0",
        "bottom-0 left-0",
        "bottom-0 right-0",
      ].map((pos, idx) => (
        <div
          key={idx}
          className={`absolute w-2 h-2 border-gray-400 dark:border-gray-600 group-hover:border-gray-600 dark:group-hover:border-gray-500 ${pos} ${
            pos.includes("top") ? "border-t" : "border-b"
          } ${pos.includes("left") ? "border-l" : "border-r"}`}
        />
      ))}

      <div className="flex flex-col gap-2 h-full justify-between">
        <div>
          <a
            href={projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black dark:text-white text-lg font-semibold hover:underline"
          >
            {name}
            <MoveUpRight
              size={16}
              className="inline-flex ml-4 text-gray-500 dark:text-gray-400"
            />
          </a>
          {status && (
            <p className="text-orange-500 dark:text-orange-400 text-xs flex items-center justify-end animate-pulse">
              {status}
            </p>
          )}
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
            {description}
          </p>
        </div>

        <div className="flex justify-start">
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition"
            aria-label="GitHub Link"
          >
            <GithubIcon size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
