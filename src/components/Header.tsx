"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Header() {
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "h") {
        router.push("/");
      } else if (e.key === "b") {
        router.push("/blog");
      } else if (e.key === "p") {
        router.push("/projects");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [router]);

  return (
    <nav className="flex space-x-4 mb-12 text-gray-400">
      <Link href="/" className="hover:text-white transition-colors group  ">
        <span className="text-neutral-700 group-hover:text-neutral-500">[</span>
        h
        <span className="text-neutral-700 group-hover:text-neutral-500">]</span>{" "}
        home
      </Link>
      <Link href="/projects" className="hover:text-white transition-colors group  ">
        <span className="text-neutral-700 group-hover:text-neutral-500">[</span>
        p
        <span className="text-neutral-700 group-hover:text-neutral-500">]</span>{" "}
        projects
      </Link>
      <Link href="/blogs" className="hover:text-white transition-colors group  ">
        <span className="text-neutral-700 group-hover:text-neutral-500">[</span>
        b
        <span className="text-neutral-700 group-hover:text-neutral-500">]</span>{" "}
        blogs
      </Link>
    </nav>
  );
}
