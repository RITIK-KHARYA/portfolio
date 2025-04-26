import { ArrowUpRight } from "lucide-react";

interface BlogSectionProps {
  title?: string;
  description?: string;
  createdAt?: string;
  linkId?: string;
}

export default function BlogSection({
  title,
  description,
  createdAt,
  linkId,
}: BlogSectionProps) {
  return (
    <a
      href={"/blog"}
      className="group w-full flex items-center justify-between px-4 py-3 border-b border-neutral-800 hover:bg-neutral-900/40 transition-all duration-200 relative overflow-hidden "
    >
      <div className="flex flex-col gap-1 max-w-[85%]">
        {title ? (
          <>
            <h3 className="font-mono text-sm font-medium text-neutral-300 group-hover:text-white transition-colors duration-200">
              {title}
            </h3>
            <div className="flex items-center gap-3">
              <p className="text-xs text-neutral-400 group-hover:text-neutral-300 line-clamp-1 transition-colors duration-200">
                {description}
              </p>
              {createdAt && (
                <span className="text-[10px] font-mono text-neutral-500 group-hover:text-neutral-400 transition-colors duration-200">
                  {createdAt}
                </span>
              )}
            </div>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <div className=" rounded-full bg-neutral-800 " >
                🍒
            </div>
            <p className="text-xs font-mono text-white animate-pulse">Cooking...</p>
          </div>
        )}
      </div>
      <div className="flex items-center justify-center h-8 w-8 rounded-full group-hover:bg-neutral-800 transition-all duration-200">
        <ArrowUpRight
          size={16}
          className="text-neutral-500 group-hover:text-white transition-all duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
        />
      </div>

      {/* Hover indicator line */}
      <div className="absolute left-0 top-0 h-full w-[2px] bg-transparent group-hover:bg-red-500 transition-all duration-200" />
    </a>
  );
}
