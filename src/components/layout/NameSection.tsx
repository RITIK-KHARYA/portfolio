"use client";

import { ThemeToggle } from "./ThemeToggle";

export function NameSection() {
  return (
    <div className="relative mb-12">
      {/* Light green rectangular highlight */}
      <div className="absolute top-0 left-0 w-20 h-14 sm:w-24 sm:h-16 bg-green-accent dark:bg-green-accent rounded-lg -z-10" />
      
      {/* Annotation "That's Me" */}
      <div className="relative mb-2">
        <span className="handwritten text-xs sm:text-sm text-gray-600 dark:text-gray-400 absolute -top-5 sm:-top-6 left-6 sm:left-8">
          That&apos;s Me
          <svg
            className="inline-block ml-1 w-3 h-3 sm:w-4 sm:h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </span>
      </div>

      {/* Name with horizontal line extending to divider and theme toggle */}
      <div className="flex items-center gap-2 sm:gap-4 relative">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold italic text-black dark:text-white">
          Ritik Kharya
        </h1>
        
        {/* Theme Toggle - positioned aesthetically after name */}
        <div className="ml-2 sm:ml-3">
          <ThemeToggle />
        </div>
        
        {/* Horizontal line with circle - extends to divider on larger screens */}
        <div className="hidden lg:flex items-center flex-1 ml-4">
          <div className="border-t border-dashed border-gray-400 dark:border-gray-600 flex-1" />
          <div className="w-2 h-2 rounded-full border-2 border-gray-400 dark:border-gray-600 bg-transparent flex-shrink-0" />
        </div>
      </div>
    </div>
  );
}

