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
      <Link href="/" className="hover:text-white transition-colors">
        [h] home
      </Link>
      <Link href="/blog" className="hover:text-white transition-colors">
        [b] blog
      </Link>
      <Link href="/projects" className="hover:text-white transition-colors">
        [p] projects
      </Link>
    </nav>
  );
}
