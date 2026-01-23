"use client";

import { EXPERIENCE_DATA } from "@/shared/data/experience";
import Link from "next/link";

export default function HomeExperienceSection() {
  return (
    <section className="relative py-10 bg-transparent">
      {/* Header */}
      <header className="mb-10 flex items-center gap-3">
        <h2 className="text-xl sm:text-2xl font-semibold flex gap-x-2 text-black dark:text-white">
          <span className="text-black/30 dark:text-white/30">*</span>
          Experience
        </h2>
      </header>

      {/* Timeline */}
      <ul className="relative pl-6 space-y-8">
        {/* Spine */}
        <span className="absolute left-[5px] top-1 bottom-1 w-px bg-black/15 dark:bg-white/15" />

        {EXPERIENCE_DATA.map(({ company, role, website }, idx) =>
          company.length > 0 ? (
            <li
              key={company + idx}
              className="relative pl-6 group opacity-0 translate-y-2 animate-[fadeIn_0.6s_ease_forwards]"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              {/* Active spine */}
              <span className="absolute left-[5px] top-1 h-full w-px bg-black dark:bg-white scale-y-0 origin-top group-hover:scale-y-100 transition-transform duration-500" />

              {/* Dot */}
              <span className="absolute left-[1px] top-1.5 h-2.5 w-2.5 rounded-full bg-black/40 dark:bg-white/40 group-hover:bg-black dark:group-hover:bg-white group-hover:shadow-[0_0_10px_rgba(0_0_0_0.35)] dark:group-hover:shadow-[0_0_10px_rgba(255_255_255_0.6)] transition-all duration-300" />

              {/* Content */}
              <div className="leading-[1.25]">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-medium text-black/90 dark:text-white/90 group-hover:text-black dark:group-hover:text-white transition">
                    {website ? (
                      <Link
                        href={website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative inline-block"
                      >
                        {company}

                       
                      </Link>
                    ) : (
                      company
                    )}
                  </h3>

                  {/* Latest badge */}
                  {idx === 0 && (
                    <span className="rounded-full bg-green-500/10 px-2 py-0.5 text-[10px] text-green-600 dark:text-green-400">
                      Latest
                    </span>
                  )}
                </div>

                {/* Role */}
                <span className="flex items-center gap-2 flex-inline">
                  <p className="mt-1 text-xs text-black/50 dark:text-white/40 opacity-70 group-hover:opacity-100 translate-y-0.5 group-hover:translate-y-0 transition-all duration-300">
                  {role}
                </p>
                 {/* Hover hint */}
                        <span className="inline-block w-max rounded-md border border-black/10 dark:border-white/10 bg-white dark:bg-transparent px-2 py-1 text-[11px] text-black/70 dark:text-white/70 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
                          Visit website ↗
                        </span>
                </span>
              </div>
            </li>
          ) : null
        )}
      </ul>
    </section>
  );
}
