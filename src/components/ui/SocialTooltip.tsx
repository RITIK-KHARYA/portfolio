"use client";

import * as React from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

interface SocialTooltipProps {
  children: React.ReactNode;
  label: string;
  side?: "top" | "bottom" | "left" | "right";
  username?: string;
  description?: string;
  theme?: "github" | "twitter" | "email" | "peerlist" | "instagram";
}

export function SocialTooltip({
  children,
  label,
  side = "top",
  username,
  description,
  theme = "github",
}: SocialTooltipProps) {
  return (
    <TooltipProvider delayDuration={100} skipDelayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent
          side={side}
          sideOffset={6}
          className={cn(
            // Override default tooltip styles
            "!p-0",
            "!m-0",
            "!border-0",
            "!shadow-none",
            "!bg-transparent",
            "!rounded-[8px]",
            "!z-[9999]",
            "!overflow-visible"
          )}
        >
          <div
            className={cn(
              // Apple-like compact padding
              "px-2 py-1.5",
              // Unified background - subtle and refined
              "bg-white/95 dark:bg-black/95",
              // Apple-like refined shadows (layered, subtle)
              "shadow-[0_1px_3px_rgba(0,0,0,0.08),0_4px_12px_rgba(0,0,0,0.04)]",
              "dark:shadow-[0_1px_3px_rgba(0,0,0,0.3),0_4px_12px_rgba(0,0,0,0.2)]",
              // Compact rounded corners (Apple uses 8px)
              "rounded-[8px]",
              // Layout
              username ? "whitespace-normal" : "whitespace-nowrap",
              "min-w-fit max-w-[200px]",
              // Smooth, refined transitions
              "transition-all duration-150 ease-out",
              // Backdrop blur for modern glass effect (subtle)
              "backdrop-blur-sm"
            )}
          >
            {username ? (
              <div className="flex flex-col gap-[2px]">
                <span className="text-[11px] font-medium text-foreground leading-tight tracking-[-0.01em]">
                  {label}
                </span>
                <span className="text-[10px] font-normal text-muted-foreground leading-tight tracking-[-0.01em]">
                  {username}
                </span>
                {description && (
                  <span className="text-[9px] font-normal text-muted-foreground/80 leading-tight tracking-[-0.01em] italic">
                    {description}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-[11px] font-medium text-foreground leading-tight tracking-[-0.01em]">
                {label}
              </span>
            )}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
