"use client";
import Link from "next/link";
import { useKeyboardNavigation } from "@/shared/hooks";
import { ROUTES } from "@/shared/constants/routes";

export function Header() {
  useKeyboardNavigation();

  return (
    <nav className="flex space-x-6 text-black dark:text-white">
      <Link
        href={ROUTES.BLOG}
        className="hover:text-gray-600 dark:hover:text-gray-400 transition-colors"
      >
        [Blog]
      </Link>
      <Link
        href={ROUTES.PROJECTS}
        className="hover:text-gray-600 dark:hover:text-gray-400 transition-colors"
      >
        [Projects]
      </Link>
      <Link
        href={ROUTES.EXPERIENCE}
        className="hover:text-gray-600 dark:hover:text-gray-400 transition-colors"
      >
        [Experience]
      </Link>
    </nav>
  );
}
