"use client";

import { EXPERIENCE_DATA } from "@/shared/data/experience";
import Link from "next/link";

const companies = Object.values(
  EXPERIENCE_DATA.reduce(
    (acc, item) => {
      if (!acc[item.company]) {
        acc[item.company] = {
          company: item.company,
          website:
            item.website ||
            EXPERIENCE_DATA.find((exp) => exp.company === item.company)?.website ||
            "",
        };
      }
      return acc;
    },
    {} as Record<string, { company: string; website: string }>
  )
);

export default function HomeExperienceSection() {
  return (
    <section className="py-10">
      <header className="mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold flex gap-x-2 text-black dark:text-white">
          <span className="text-black/25 dark:text-white/25">*</span>
          Experience
        </h2>
      </header>

      <ul className="space-y-1">
        {companies.map(({ company, website }, idx) => (
          <li
            key={company}
            className="group flex items-center gap-3"
            style={{
              animation: "fadeSlideIn 0.45s ease forwards",
              animationDelay: `${idx * 60}ms`,
              opacity: 0,
            }}
          >
            {/* Index */}
            <span className="w-5 text-right text-[10px] font-mono text-black/20 dark:text-white/20 select-none tabular-nums shrink-0">
              {String(idx + 1).padStart(2, "0")}
            </span>

            {/* Dash */}
            <span className="h-px w-3 bg-black/15 dark:bg-white/15 shrink-0 group-hover:w-5 transition-all duration-300" />

            {/* Company name */}
            {website ? (
              <Link
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-black/70 dark:text-white/60 hover:text-black dark:hover:text-white transition-colors duration-200 group-hover:tracking-wide tracking-normal transition-[letter-spacing] duration-300"
              >
                {company}
              </Link>
            ) : (
              <span className="text-sm text-black/70 dark:text-white/60 group-hover:text-black dark:group-hover:text-white transition-colors duration-200">
                {company}
              </span>
            )}
          </li>
        ))}
      </ul>

      <style jsx>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateX(-6px); }
          to   { opacity: 1; transform: translateX(0);    }
        }
      `}</style>
    </section>
  );
}
