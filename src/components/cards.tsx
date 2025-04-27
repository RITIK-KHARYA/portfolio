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
  status?:string,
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
    <div className="w-[22rem] h-48 border bg-neutral-900 border-neutral-800 relative rounded-md p-4 shadow-md transition hover:shadow-neutral-800/20 group ">
      {[
        "top-0 left-0",
        "top-0 right-0",
        "bottom-0 left-0",
        "bottom-0 right-0",
      ].map((pos, idx) => (
        <div
          key={idx}
          className={`absolute w-2 h-2 border-neutral-700 group-hover:border-neutral-500 ${pos} ${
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
            className="text-white text-lg font-semibold hover:underline"
          >
            {ProjectName}

            <MoveUpRight
              size={16}
              className="inline-flex ml-4 text-neutral-400 "
            />
          </a>
          <p className="text-orange-400 text-xs flex items-center justify-end animate-pulse ">
            {
              status
            }
          </p>
          <p className="text-sm text-gray-400 mt-4">{ProjectDescription}</p>
        </div>

        <div className="flex justify-start">
          <a
            href={GithubLinK}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition"
            aria-label="GitHub Link"
          >
            <GithubIcon size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
