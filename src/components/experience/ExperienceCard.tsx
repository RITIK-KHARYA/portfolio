"use client";

import {
  ExperienceAchievement,
  ExperienceCategory,
  getMetricPercentage,
} from "@/shared/data/experience";

interface ExperienceCardProps {
  achievement: ExperienceAchievement;
}

const CategoryGraphic = ({
  category,
  metric,
}: {
  category: ExperienceCategory;
  metric?: string;
}) => {
  const parsed = getMetricPercentage(metric);
  // Graphics that encode a value use a neutral fill when there is no number to show.
  const percentage = parsed ?? 50;
  const hasMetric = parsed !== null;

  switch (category) {
    case "performance":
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
              strokeOpacity={i === 0 ? 1 : i === 1 ? 0.6 : 0.25}
              className="text-black dark:text-white"
            />
          ))}
        </svg>
      );

    case "code-quality":
      return (
        <svg width="80" height="60" viewBox="0 0 80 60">
          {Array.from({ length: 30 }).map((_, i) => {
            const x = (i % 6) * 11 + 10;
            const y = Math.floor(i / 6) * 10 + 10;
            const filled = hasMetric && i < (percentage / 100) * 30;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={filled ? 3.5 : 2}
                fill="currentColor"
                fillOpacity={filled ? 1 : 0.2}
                className="text-black dark:text-white"
              />
            );
          })}
        </svg>
      );

    case "engagement":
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
          {hasMetric && (
            <rect
              x="24"
              y={50 - (percentage / 100) * 38}
              width="32"
              height={(percentage / 100) * 38}
              fill="currentColor"
              fillOpacity="0.65"
              className="text-black dark:text-white"
            />
          )}
        </svg>
      );

    case "collaboration":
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
          {[
            [18, 12],
            [62, 12],
            [18, 48],
            [62, 48],
          ].map(([x, y], i) => (
            <g key={i}>
              <line
                x1="40"
                y1="30"
                x2={x}
                y2={y}
                stroke="currentColor"
                strokeWidth="2"
                className="text-black dark:text-white"
              />
              <circle
                cx={x}
                cy={y}
                r="5"
                fill="currentColor"
                className="text-black dark:text-white"
              />
            </g>
          ))}
        </svg>
      );

    default:
      return null;
  }
};

export function ExperienceCard({ achievement }: ExperienceCardProps) {
  return (
    <div
      className="
        group relative rounded-xl p-5 overflow-hidden h-full
        flex flex-col
        bg-gradient-to-b from-neutral-900 to-neutral-950
        border border-neutral-800/70
        shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.6)]
        hover:border-neutral-700
        transition-all duration-300
      "
    >
      {/* top light */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10" />

      {/* category */}
      <div className="absolute top-4 right-4">
        <span className="text-[8px] uppercase tracking-[0.2em] text-neutral-500">
          {achievement.category.replace("-", " ")}
        </span>
      </div>

      {/* metric */}
      <div className="mb-3 mt-1">
        <div
          className={
            achievement.metric
              ? "text-sm font-mono font-bold tracking-[-0.04em] text-neutral-100"
              : "text-sm font-mono font-bold tracking-[-0.04em] uppercase text-neutral-300"
          }
        >
          {achievement.metric ?? achievement.label}
        </div>
        <div className="mt-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-400">
          {achievement.title}
        </div>
      </div>

      {/* description */}
      <p className="mb-4 text-[10.5px] leading-[1.6] text-neutral-400">
        {achievement.description}
      </p>

      {/* footer */}
      <div className="mt-auto border-t border-neutral-800/60 pt-4">
        <div className="text-[8.5px] text-neutral-500">{achievement.role}</div>
      </div>

      {/* graphic */}
      <div className="pointer-events-none absolute bottom-3 right-3 opacity-20">
        <CategoryGraphic
          category={achievement.category}
          metric={achievement.metric}
        />
      </div>
    </div>
  );
}
