"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Header() {
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Only trigger if not typing in an input/textarea
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.key === "h" || e.key === "H") {
        router.push("/");
      } else if (e.key === "b" || e.key === "B") {
        router.push("/blog");
      } else if (e.key === "p" || e.key === "P") {
        router.push("/projects");
      } else if (e.key === "e" || e.key === "E") {
        router.push("/experience");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [router]);

  return (
<>
 <nav className="flex w-full items-center justify-evenly gap-y-1 mb-5 font-mono text-sm tracking-tight">

      <Link
        href="/"
        prefetch
        className="transition-colors group whitespace-nowrap text-neutral-900 dark:text-neutral-100 hover:text-black dark:hover:text-white"
      >
        <span className="text-neutral-700">[</span>
        <span className="text-neutral-900 dark:text-neutral-100">
          h
        </span>
        <span className="text-neutral-700">]</span>
        <span className="ml-0.5">home</span>
      </Link>
      <Link
        href="/projects"
        prefetch
        className="transition-colors group whitespace-nowrap text-neutral-900 dark:text-neutral-100 hover:text-black dark:hover:text-white"
      >
        <span className="text-neutral-700">[</span>
        <span className="text-neutral-900 dark:text-neutral-100">
          p
        </span>
        <span className="text-neutral-700">]</span>
        <span className="ml-0.5">projects</span>
      </Link>
      <Link
        href="/blog"
        prefetch
        className="transition-colors group whitespace-nowrap text-neutral-900 dark:text-neutral-100 hover:text-black dark:hover:text-white"
      >
        <span className="text-neutral-700">[</span>
        <span className="text-neutral-900 dark:text-neutral-100">
          b
        </span>
        <span className="text-neutral-700">]</span>
        <span className="ml-0.5">blog</span>
      </Link>
      <Link
        href="/experience"
        prefetch
        className="transition-colors group whitespace-nowrap text-neutral-900 dark:text-neutral-100 hover:text-black dark:hover:text-white"
      >
        <span className="text-neutral-700">[</span>
        <span className="text-neutral-900 dark:text-neutral-100">
          e
        </span>
        <span className="text-neutral-700">]</span>
        <span className="ml-0.5">experience</span>
      </Link>
      
    </nav>
    <hr className="border-gray-300 border-dashed w-full dark:border-gray-700" />
 </>
  );
}
