"use client";
import Link from "next/link";
import { useKeyboardNavigation } from "@/shared/hooks";
import { ROUTES } from "@/shared/constants/routes";

export function Header() {
  useKeyboardNavigation();

  return (
    <nav className="flex space-x-4 mb-12 text-gray-400">
      <Link
        href={ROUTES.HOME}
        className="hover:text-white transition-colors group"
      >
        <span className="text-neutral-700 group-hover:text-neutral-500">[</span>
        h
        <span className="text-neutral-700 group-hover:text-neutral-500">]</span>{" "}
        home
      </Link>
      <Link
        href={ROUTES.PROJECTS}
        className="hover:text-white transition-colors group"
      >
        <span className="text-neutral-700 group-hover:text-neutral-500">[</span>
        p
        <span className="text-neutral-700 group-hover:text-neutral-500">]</span>{" "}
        projects
      </Link>
      <Link
        href={ROUTES.BLOG}
        className="hover:text-white transition-colors group"
      >
        <span className="text-neutral-700 group-hover:text-neutral-500">[</span>
        b
        <span className="text-neutral-700 group-hover:text-neutral-500">]</span>{" "}
        blogs
      </Link>
    </nav>
  );
}

