"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { BlogPost } from "@/shared/types";
import { ROUTES, getBlogRoute } from "@/shared/constants/routes";
import { BlogCard } from "./BlogCard";

const SHORTCUTS = [
  { keys: ["j"], label: "next post" },
  { keys: ["k"], label: "previous post" },
  { keys: ["Enter"], label: "open post" },
  { keys: ["h"], label: "home" },
  { keys: ["/"], label: "search" },
  { keys: ["?"], label: "toggle this list" },
];

function isTypingTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA" ||
      target.tagName === "SELECT")
  );
}

interface BlogKeyboardNavProps {
  posts: BlogPost[];
}

export function BlogKeyboardNav({ posts }: BlogKeyboardNavProps) {
  const router = useRouter();
  const listRef = useRef<HTMLUListElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showShortcuts, setShowShortcuts] = useState(true);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const lastIndex = posts.length - 1;
  const currentIndex = Math.min(activeIndex, lastIndex);

  // Check if a post matches the search query (case-insensitive)
  const matchesSearch = (post: BlogPost) => {
    if (!searchQuery) return false;
    const query = searchQuery.toLowerCase();
    return (
      post.title.toLowerCase().includes(query) ||
      post.description.toLowerCase().includes(query) ||
      post.slug.toLowerCase().includes(query)
    );
  };

  // Auto-focus search input when shown
  useEffect(() => {
    if (showSearch && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [showSearch]);

  /**
   * Moves selection and real DOM focus together, so Enter opens the card
   * natively and screen readers announce it. Programmatic focus still matches
   * :focus-visible because the trigger was a key press.
   */
  const step = useCallback(
    (delta: number) => {
      setActiveIndex((current) => {
        const next = (current + delta + posts.length) % posts.length;
        const links = listRef.current?.querySelectorAll<HTMLAnchorElement>("a");
        links?.[next]?.focus();
        return next;
      });
    },
    [posts.length],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      // Allow "/" to work even when typing (to trigger search)
      if (isTypingTarget(event.target) && event.key !== "/") return;
      // Let the focused link handle its own activation.
      if (event.key === "Enter" && event.target instanceof HTMLAnchorElement) {
        return;
      }

      switch (event.key) {
        case "j":
          event.preventDefault();
          step(1);
          break;
        case "k":
          event.preventDefault();
          step(-1);
          break;
        case "Enter":
        case "o": {
          const post = posts[currentIndex];
          if (post) {
            event.preventDefault();
            router.push(getBlogRoute(post.slug));
          }
          break;
        }
        case "h":
          event.preventDefault();
          router.push(ROUTES.HOME);
          break;
        case "/":
          event.preventDefault();
          setShowSearch(true);
          setSearchQuery("");
          break;
        case "?":
          event.preventDefault();
          setShowShortcuts((visible) => !visible);
          break;
        case "Escape":
          if (showSearch) {
            setShowSearch(false);
            setSearchQuery("");
          } else {
            setShowShortcuts(false);
          }
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, posts, router, step, showSearch]);

  if (posts.length === 0) {
    return (
      <p className="text-gray-600 dark:text-gray-400">
        No blog posts yet. Check back soon!
      </p>
    );
  }

  return (
    <>
      <ul ref={listRef} className="flex flex-col gap-3">
        {posts.map((post, index) => (
          <li key={post.id}>
            <BlogCard
              post={post}
              active={index === currentIndex}
              highlight={matchesSearch(post)}
            />
          </li>
        ))}
      </ul>

      <div className="mt-12 border-t border-neutral-200 pt-4 dark:border-neutral-800/60">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setShowShortcuts((visible) => !visible)}
            aria-expanded={showShortcuts}
            className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 transition-colors hover:text-neutral-700 dark:text-neutral-600 dark:hover:text-neutral-300"
          >
            {showShortcuts ? "hide shortcuts" : "show shortcuts"}
          </button>

          {/* Search input on the right side of shortcut area */}
          {showSearch && (
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search posts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 max-w-md rounded border border-neutral-300 bg-white px-4 py-2 text-sm outline-none transition-colors dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  e.preventDefault();
                  setShowSearch(false);
                  setSearchQuery("");
                }
              }}
              onBlur={() => {
                setShowSearch(false);
                setSearchQuery("");
              }}
            />
          )}
        </div>

        {showShortcuts && (
          <ul className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
            {SHORTCUTS.map((shortcut) => (
              <li
                key={shortcut.label}
                className="flex items-center gap-2 text-[11px] text-neutral-500 dark:text-gray-500"
              >
                <span className="flex gap-1">
                  {shortcut.keys.map((key) => (
                    <kbd
                      key={key}
                      className="rounded border border-neutral-300 bg-white px-1.5 py-0.5 font-mono text-[10px] text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
                    >
                      {key}
                    </kbd>
                  ))}
                </span>
                {shortcut.label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
