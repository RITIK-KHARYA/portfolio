"use client";

import Link from "next/link";
import { useMotionValue, motion, useMotionTemplate } from "framer-motion";
import { BlogPost } from "@/shared/types";
import { getBlogRoute } from "@/shared/constants/routes";
import { MouseEvent } from "react";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <Link href={getBlogRoute(post.slug)}>
      <motion.div
        onMouseMove={handleMouseMove}
        className="
          group relative rounded-xl p-5 overflow-hidden cursor-pointer
          bg-neutral-950/80 backdrop-blur-sm
          border border-neutral-800/70
          hover:border-neutral-600/50
          shadow-[inset_0_1px_0_rgba(255,255,255,0.03),0_12px_36px_-12px_rgba(0,0,0,0.8)]
          hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_24px_48px_-12px_rgba(0,0,0,0.9)]
          transition-all duration-300
        "
      >
        {/* Dynamic Spotlight Effect */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                450px circle at ${mouseX}px ${mouseY}px,
                rgba(255, 255, 255, 0.08),
                transparent 80%
              )
            `,
          }}
        />

        {/* Top Rim Light */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-50 group-hover:via-white/25 group-hover:opacity-100 transition-all duration-500" />

        {/* Date Badge */}
        <div className="absolute top-4 right-4 z-10">
          <span className="text-[9px] uppercase tracking-[0.25em] text-neutral-500 font-medium group-hover:text-neutral-300 transition-colors">
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>

        {/* Title */}
        <div className="mb-3 mt-1 pr-16 relative z-10">
          <div className="text-sm font-mono font-bold tracking-tight text-neutral-200 group-hover:text-white transition-colors line-clamp-2">
            {post.title}
          </div>
        </div>

        {/* Description */}
        <p className="mb-4 text-[10.5px] leading-relaxed text-neutral-400 group-hover:text-neutral-300 transition-colors line-clamp-3 relative z-10">
          {post.description}
        </p>

        {/* Footer */}
        <div className="border-t border-neutral-800/40 pt-4 flex items-center justify-between relative z-10">
          <div className="text-[9px] text-neutral-500 uppercase tracking-[0.2em] group-hover:text-neutral-200 transition-all duration-300 flex items-center gap-1">
            Read Story 
            <span className="translate-x-0 group-hover:translate-x-1 transition-transform duration-300">→</span>
          </div>
          
          <div className="w-1 h-1 rounded-full bg-neutral-800 group-hover:bg-green-500/50 transition-colors duration-500" />
        </div>
      </motion.div>
    </Link>
  );
}
