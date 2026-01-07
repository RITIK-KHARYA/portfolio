import { ArrowUpRight } from "lucide-react";
import { BlogPost } from "@/shared/types";
import { ROUTES } from "@/shared/constants/routes";

interface BlogSectionProps extends BlogPost {}

export function BlogSection({
  title,
  description,
  createdAt,
  linkId,
}: BlogSectionProps) {
  return (
    <a
      href={ROUTES.BLOG}
      className="group w-full flex items-center justify-between px-4 py-3 border-b border-gray-300 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900 transition-all duration-200 relative overflow-hidden"
    >
      <div className="flex flex-col gap-1 max-w-[85%]">
        {title ? (
          <>
            <h3 className="font-mono text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-black dark:group-hover:text-white transition-colors duration-200">
              {title}
            </h3>
            <div className="flex items-center gap-3">
              <p className="text-xs text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300 line-clamp-1 transition-colors duration-200">
                {description}
              </p>
              {createdAt && (
                <span className="text-[10px] font-mono text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors duration-200">
                  {createdAt}
                </span>
              )}
            </div>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <div className="rounded-full bg-gray-200 dark:bg-gray-800">🍒</div>
            <p className="text-xs font-mono text-gray-600 dark:text-gray-400 animate-pulse">
              Cooking...
            </p>
          </div>
        )}
      </div>
      <div className="flex items-center justify-center h-8 w-8 rounded-full group-hover:bg-gray-200 dark:group-hover:bg-gray-800 transition-all duration-200">
        <ArrowUpRight
          size={16}
          className="text-gray-400 dark:text-gray-500 group-hover:text-black dark:group-hover:text-white transition-all duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
        />
      </div>

      <div className="absolute left-0 top-0 h-full w-[2px] bg-transparent group-hover:bg-green-accent transition-all duration-200" />
    </a>
  );
}

