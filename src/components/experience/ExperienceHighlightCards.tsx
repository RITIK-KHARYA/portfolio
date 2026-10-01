"use client";

import { EXPERIENCE_DATA } from "@/shared/data/experience";
import Link from "next/link";

// Group entries by company
const grouped = Object.values(
  EXPERIENCE_DATA.reduce(
    (acc, item) => {
      if (!acc[item.company]) {
        acc[item.company] = {
          company: item.company,
          role: item.role,
          website: item.website,
          description: item.description,
          metrics: [],
          category: item.category,
        };
      }
      acc[item.company].metrics.push({
          title: item.title,
          metric: item.metric ?? item.label ?? "",
        });
        return acc;
      },
      {} as Record<
        string,
        {
          company: string;
          role: string;
          website: string;
          description: string;
          metrics: { title: string; metric: string }[];
          category: string;
        }
      >
  )
);

const categoryAccent: Record<string, string> = {
  performance:   "from-blue-500/10 via-transparent to-transparent border-blue-500/15",
  "code-quality":"from-violet-500/10 via-transparent to-transparent border-violet-500/15",
  engagement:    "from-emerald-500/10 via-transparent to-transparent border-emerald-500/15",
  "ui-ux":       "from-pink-500/10 via-transparent to-transparent border-pink-500/15",
  optimization:  "from-amber-500/10 via-transparent to-transparent border-amber-500/15",
  collaboration: "from-cyan-500/10 via-transparent to-transparent border-cyan-500/15",
};

const categoryDot: Record<string, string> = {
  performance:   "bg-blue-500/70",
  "code-quality":"bg-violet-500/70",
  engagement:    "bg-emerald-500/70",
  "ui-ux":       "bg-pink-500/70",
  optimization:  "bg-amber-500/70",
  collaboration: "bg-cyan-500/70",
};

export function ExperienceHighlightCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1">
      {grouped.map(({ company, role, website, description, metrics, category }, idx) => {
        const accent = categoryAccent[category] ?? "from-white/5 via-transparent to-transparent border-white/10";
        const dot    = categoryDot[category]    ?? "bg-white/40";
        const topMetric = metrics[0];

        return (
          <div
            key={company}
            className={`
              relative rounded-2xl border bg-gradient-to-br overflow-hidden
              ${accent}
              bg-neutral-50 dark:bg-neutral-900/60
              backdrop-blur-sm
              p-5 flex flex-col gap-3
              hover:shadow-md hover:-translate-y-[2px]
              transition-all duration-300 ease-out
              group
            `}
            style={{
              animation: `fadeSlideIn 0.5s ease forwards`,
              animationDelay: `${idx * 70}ms`,
              opacity: 0,
            }}
          >
            {/* Top row: dot + company + role */}
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className={`mt-[3px] h-2 w-2 rounded-full shrink-0 ${dot}`} />
                <div>
                  <h3 className="text-sm font-semibold text-black dark:text-white leading-tight">
                    {website ? (
                      <Link
                        href={website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline underline-offset-4"
                      >
                        {company}
                      </Link>
                    ) : (
                      company
                    )}
                  </h3>
                  <p className="text-[11px] text-black/40 dark:text-white/40 mt-0.5">{role}</p>
                </div>
              </div>

              {/* Top metric badge */}
              {topMetric?.metric && (
                <span className="shrink-0 text-xs font-mono font-bold text-black/70 dark:text-white/70 bg-black/5 dark:bg-white/5 border border-black/8 dark:border-white/8 rounded-lg px-2 py-1 leading-none">
                  {topMetric.metric}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-[11.5px] leading-relaxed text-black/55 dark:text-white/50">
              {description}
            </p>

            {/* All metric chips */}
            <div className="flex flex-wrap gap-1.5 mt-auto">
              {metrics.map(({ title, metric }) => (
                <span
                  key={title}
                  aria-hidden={metric ? undefined : true}
                  className="inline-flex items-center gap-1 rounded-md bg-black/[0.04] dark:bg-white/[0.05] border border-black/6 dark:border-white/6 px-2 py-0.5 text-[10px] text-black/55 dark:text-white/50"
                >
                  <span className="font-semibold font-mono text-black/75 dark:text-white/75">{metric}</span>
                  {title}
                </span>
              ))}
            </div>

            {/* Subtle hover shimmer */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/5 via-transparent to-transparent" />
          </div>
        );
      })}

      <style jsx>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0);   }
        }
      `}</style>
    </div>
  );
}
