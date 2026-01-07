"use client";

import { ExperienceAchievement } from "@/shared/data/experience";

interface ExperienceCardProps {
  achievement: ExperienceAchievement;
}

// Custom SVG Graphics for each category - matching weather app style
const CategoryGraphic = ({
  category,
  metric,
}: {
  category: string;
  metric: string;
}) => {
  const numericValue = parseFloat(metric.replace(/[^0-9.]/g, "")) || 0;
  const percentage =
    numericValue > 0 && numericValue <= 100 ? numericValue : 50;

  switch (category) {
    case "performance":
      // Arc diagram like UV index - sharp concentric arcs
      return (
        <svg width="80" height="60" viewBox="0 0 80 60">
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M ${8 + i * 4} ${52} A ${32 - i * 4} ${32 - i * 4} 0 0 1 ${
                72 - i * 4
              } ${52}`}
              fill="none"
              stroke="currentColor"
              strokeWidth={i === 0 ? 2.5 : i === 1 ? 1.5 : 1}
              strokeOpacity={i === 0 ? 1 : i === 1 ? 0.6 : 0.3}
              className="text-black dark:text-white"
            />
          ))}
        </svg>
      );

    case "code-quality":
      // Grid pattern like air quality - sharp dots
      return (
        <svg width="80" height="60" viewBox="0 0 80 60">
          {Array.from({ length: 30 }).map((_, i) => {
            const x = (i % 6) * 11 + 10;
            const y = Math.floor(i / 6) * 10 + 10;
            const filled = i < (percentage / 100) * 30;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={filled ? 3.5 : 2}
                fill="currentColor"
                fillOpacity={filled ? 1 : 0.25}
                className="text-black dark:text-white"
              />
            );
          })}
        </svg>
      );

    case "engagement":
      // Rising trend/growth indicator - sharp upward curve
      return (
        <svg width="80" height="60" viewBox="0 0 80 60">
          <path
            d="M 8 52 L 18 42 L 28 36 L 38 26 L 48 20 L 58 14 L 68 8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-black dark:text-white"
          />
          <circle
            cx="68"
            cy="8"
            r="4"
            fill="currentColor"
            className="text-black dark:text-white"
          />
        </svg>
      );

    case "ui-ux":
      // Triangular visibility-like shape - sharp triangle
      return (
        <svg width="80" height="60" viewBox="0 0 80 60">
          <path
            d="M 40 8 L 66 52 L 14 52 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-black dark:text-white"
          />
          <path
            d="M 40 18 Q 52 34 40 48"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4,3"
            className="text-black dark:text-white"
          />
        </svg>
      );

    case "optimization":
      // Cylindrical container like humidity - sharp container
      return (
        <svg width="80" height="60" viewBox="0 0 80 60">
          <rect
            x="24"
            y="12"
            width="32"
            height="38"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-black dark:text-white"
          />
          <rect
            x="24"
            y={50 - (percentage / 100) * 38}
            width="32"
            height={(percentage / 100) * 38}
            fill="currentColor"
            fillOpacity="0.7"
            className="text-black dark:text-white"
          />
        </svg>
      );

    case "collaboration":
      // Network/branch diagram - sharp network nodes
      return (
        <svg width="80" height="60" viewBox="0 0 80 60">
          <circle
            cx="40"
            cy="30"
            r="9"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            className="text-black dark:text-white"
          />
          <line
            x1="40"
            y1="30"
            x2="18"
            y2="12"
            stroke="currentColor"
            strokeWidth="2"
            className="text-black dark:text-white"
          />
          <line
            x1="40"
            y1="30"
            x2="62"
            y2="12"
            stroke="currentColor"
            strokeWidth="2"
            className="text-black dark:text-white"
          />
          <line
            x1="40"
            y1="30"
            x2="18"
            y2="48"
            stroke="currentColor"
            strokeWidth="2"
            className="text-black dark:text-white"
          />
          <line
            x1="40"
            y1="30"
            x2="62"
            y2="48"
            stroke="currentColor"
            strokeWidth="2"
            className="text-black dark:text-white"
          />
          <circle
            cx="18"
            cy="12"
            r="5"
            fill="currentColor"
            className="text-black dark:text-white"
          />
          <circle
            cx="62"
            cy="12"
            r="5"
            fill="currentColor"
            className="text-black dark:text-white"
          />
          <circle
            cx="18"
            cy="48"
            r="5"
            fill="currentColor"
            className="text-black dark:text-white"
          />
          <circle
            cx="62"
            cy="48"
            r="5"
            fill="currentColor"
            className="text-black dark:text-white"
          />
        </svg>
      );

    default:
      return null;
  }
};

export function ExperienceCard({ achievement }: ExperienceCardProps) {
  return (
    <div className="group relative bg-white dark:bg-black border border-gray-200 dark:border-gray-800/80 rounded-xl p-5 hover:border-gray-300 dark:hover:border-gray-700 transition-all duration-200 overflow-hidden shadow-sm dark:shadow-none">
      {/* Sharp background gradient - very subtle */}
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-gray-50/50 dark:to-white/5 opacity-30 pointer-events-none" />

      {/* Category Label - Top Right, minimal and sharp */}
      <div className="absolute top-4 right-4 z-10">
        <span className="text-[8px] text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em] font-medium inter-500">
          {achievement.category.replace("-", " ")}
        </span>
      </div>

      {/* Metric Display - Dot-matrix style, prominent and sharp */}
      <div className="mb-3.5 mt-1 relative z-10">
        <div className="text-sm font-bold text-black dark:text-white mb-2.5 font-mono tracking-[-0.03em] leading-[0.85]">
          {achievement.metric}
        </div>
        <div className="text-[10px] font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-[0.15em] inter-600">
          {achievement.title}
        </div>
      </div>

      {/* Description - Sharp, minimal, weather app style */}
      <p className="text-[10.5px] text-gray-500 dark:text-gray-400 leading-[1.65] mb-4.5 pr-2 relative z-10 inter-400">
        {achievement.description}
      </p>

      {/* Company & Role - Minimal footer, sharp separation */}
      <div className="pt-4 border-t border-gray-100 dark:border-gray-800/60 relative z-10">
        {/* <div className="text-[8.5px] font-medium text-gray-400 dark:text-gray-500 uppercase tracking-[0.18em] truncate inter-500">
          {achievement.company}
        </div> */}
        <div className="text-[8.5px] text-gray-300 dark:text-gray-600 mt-1.5 inter-400">
          {achievement.role}
        </div>
      </div>

      {/* Category-specific Graphic - Weather app style, positioned absolutely */}
      <div className="absolute bottom-3 right-3 opacity-15 dark:opacity-25 pointer-events-none">
        <CategoryGraphic
          category={achievement.category}
          metric={achievement.metric}
        />
      </div>
    </div>
  );
}
