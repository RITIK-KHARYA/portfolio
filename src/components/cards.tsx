import { Github } from "lucide";
import {
  ArrowBigRight,
  GithubIcon,
  MoveRightIcon,
  MoveUpRight,
} from "lucide-react";

interface CardsProps {
  ProjectLink: string;
  ProjectName: string;
  status?: string;
  ProjectDescription: string;
  GithubLinK: string;
}

export default function Cards({
  ProjectLink,
  status,
  ProjectName,
  ProjectDescription,
  GithubLinK,
}: CardsProps) {
  return (
    <div className="w-full h-48 border rounded-none bg-white dark:bg-neutral-900 border-gray-300 dark:border-0 relative p-4 shadow-sm dark:shadow-md transition hover:shadow-md dark:hover:shadow-neutral-800/20 group">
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
          <a
            href={ProjectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black dark:text-white text-lg font-semibold hover:underline transition-colors hover:text-gray-700 dark:hover:text-gray-300"
          >
            {ProjectName}

            <MoveUpRight
              size={16}
              className="inline-flex ml-4 text-gray-500 dark:text-neutral-400 group-hover:text-gray-700 dark:group-hover:text-neutral-300 transition-colors"
            />
          </a>
          {status && (
            <p className="text-orange-500 dark:text-orange-400 text-xs flex items-center justify-end animate-pulse">
              {status}
            </p>
          )}
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
            {ProjectDescription}
          </p>
        </div>

        <div className="flex justify-start">
          <a
            href={GithubLinK}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors"
            aria-label="GitHub Link"
          >
            <GithubIcon size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
