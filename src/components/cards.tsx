import { GithubIcon, MoveUpRight, Star } from "lucide-react";
import { Project } from "@/shared/types";

interface CardsProps extends Project {
  stars?: number;
}

export default function Cards({
  name,
  description,
  githubLink,
  projectLink,
  status,
  stars,
}: CardsProps) {
  return (
    <div className="w-full h-48 border rounded-none bg-white dark:bg-neutral-900 border-gray-300 dark:border-0 relative p-5 shadow-sm dark:shadow-md transition hover:shadow-md dark:hover:shadow-neutral-800/20 group">
      {[
        "top-0 left-0",
        "top-0 right-0",
        "bottom-0 left-0",
        "bottom-0 right-0",
      ].map((pos, idx) => (
        <div
          key={idx}
          className={`absolute w-2 h-2 border-gray-400 dark:border-neutral-700 group-hover:border-gray-600 dark:group-hover:border-neutral-500 transition-colors ${pos} ${
            pos.includes("top") ? "border-t" : "border-b"
          } ${pos.includes("left") ? "border-l" : "border-r"}`}
        />
      ))}

      <div className="flex flex-col gap-2 h-full justify-between">
        <div>
          {projectLink ? (
            <a
              href={projectLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black dark:text-white text-lg font-semibold hover:underline transition-colors hover:text-gray-700 dark:hover:text-gray-300"
            >
              {name}

              <MoveUpRight
                size={16}
                className="inline-flex ml-4 text-gray-500 dark:text-neutral-400 group-hover:text-gray-700 dark:group-hover:text-neutral-300 transition-colors"
              />
            </a>
          ) : (
            <p className="text-black dark:text-white text-lg font-semibold">
              {name}
            </p>
          )}
          {status && (
            <p className="text-orange-500 dark:text-orange-400 text-xs flex items-center justify-end animate-pulse">
              {status}
            </p>
          )}
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
            {description}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
            aria-label={`${name} source code`}
          >
            <GithubIcon size={16} />
          </a>

          {typeof stars === "number" && (
            <span
              className="inline-flex items-center gap-1 text-xs tabular-nums text-gray-500 dark:text-gray-400"
              aria-label={`${stars} stars`}
            >
              <Star size={14} aria-hidden="true" />
              {stars.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}