"use client";

import Link from "next/link";
import { BlogPost } from "@/shared/types";
import { getBlogRoute } from "@/shared/constants/routes";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Link href={getBlogRoute(post.slug)}>
      <div
        className="
          group relative rounded-xl p-5 overflow-hidden cursor-pointer
          bg-gradient-to-b from-neutral-900 to-neutral-950
          border border-neutral-800/70
          shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_10px_30px_rgba(0,0,0,0.6)]
          hover:border-neutral-700
          transition-all duration-300
        "
      >
        {/* top light */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10" />

        {/* date badge */}
        <div className="absolute top-4 right-4">
          <span className="text-[8px] uppercase tracking-[0.2em] text-neutral-500">
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>

        {/* title */}
        <div className="mb-3 mt-1 pr-16">
          <div className="text-sm font-mono font-bold tracking-[-0.04em] text-neutral-100 line-clamp-2">
            {post.title}
          </div>
        </div>

        {/* description */}
        <p className="mb-4 text-[10.5px] leading-[1.6] text-neutral-400 line-clamp-3">
          {post.description}
        </p>

        {/* footer */}
        <div className="border-t border-neutral-800/60 pt-4">
          <div className="text-[8.5px] text-neutral-500 uppercase tracking-[0.15em]">
            Read More →
          </div>
        </div>

        {/* decorative graphic */}
        <div className="pointer-events-none absolute bottom-3 right-3 opacity-20">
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
        </div>
      </div>
    </Link>
  );
}
