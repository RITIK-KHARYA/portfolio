"use client";

import { ExperienceCard } from "./ExperienceCard";
import { EXPERIENCE_DATA, EXPERIENCE_COMPANIES } from "@/shared/data/experience";

export function ExperienceSection() {
  return (
    <section className="mb-14 max-w-full">
      <h2 className="text-2xl sm:text-3xl font-bold flex gap-x-2 mb-8 text-black dark:text-white tracking-tight inter-700">
        <span className="text-gray-400 dark:text-gray-500">*</span>
        Experience
      </h2>
      
      <div className="space-y-12">
        {EXPERIENCE_COMPANIES.map((company) => {
          const companyAchievements = EXPERIENCE_DATA.filter(
            (exp) => exp.company === company
          );
          const firstAchievement = companyAchievements[0];

          return (
            <div key={company} className="space-y-4">
              {/* Company Header - Sharp, minimal, aesthetic */}
              <div className="mb-5">
                <h3 className="text-lg font-semibold text-black dark:text-white mb-1 tracking-tight inter-600">
                  {company}
                </h3>
                <p className="text-[11px] text-gray-500 dark:text-gray-400 uppercase tracking-[0.15em] inter-500">
                  {firstAchievement.role}
                </p>
              </div>

              {/* Achievement Cards Grid - Tighter spacing for sharp look */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {companyAchievements.map((achievement) => (
                  <ExperienceCard key={achievement.id} achievement={achievement} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

