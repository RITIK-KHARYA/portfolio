"use client";

import { useState, createContext, useContext } from "react";
import Link from "next/link";
import { Undo2 } from "lucide-react";
import * as ScrollArea from "@radix-ui/react-scroll-area";
import { LensScrollbar } from "@/components/Landscrollbar";

interface BlogContentWithScrollbarProps {
  title: string;
  createdAt: string;
  content: string;
}

const ScrollProgressContext = createContext<number>(0);

function parseMarkdown(text: string): (string | React.ReactElement)[] {
  const parts: (string | React.ReactElement)[] = [];
  let lastIndex = 0;
  const boldRegex = /\*\*(.+?)\*\*/g;
  let match;
  let key = 0;

  while ((match = boldRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }
    parts.push(
      <strong
        key={`bold-${key++}`}
        className="font-semibold text-black dark:text-white"
      >
        {match[1]}
      </strong>
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts.length > 0 ? parts : [text];
}

function formatBlogContent(content: string): React.ReactElement {
  const lines = content.split("\n");
  const elements: React.ReactElement[] = [];
  let currentParagraph: string[] = [];
  let inList = false;
  let listItems: string[] = [];
  let listKey = 0;
  let elementKey = 0;

  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      const text = currentParagraph.join(" ").trim();
      if (text) {
        const parsedContent = parseMarkdown(text);
        elements.push(
          <p
            key={`p-${elementKey++}`}
            className="mb-4 text-sm leading-relaxed text-gray-700 dark:text-gray-300"
          >
            {parsedContent}
          </p>
        );
      }
      currentParagraph = [];
    }
  };

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul
          key={`ul-${listKey++}`}
          className="mb-6 ml-6 space-y-3 list-disc text-sm text-gray-700 dark:text-gray-300"
        >
          {listItems.map((item, idx) => {
            const cleanItem = item.replace(/^[-*]\s*/, "").trim();
            const parsedContent = parseMarkdown(cleanItem);
            return (
              <li key={idx} className="leading-relaxed">
                {parsedContent}
              </li>
            );
          })}
        </ul>
      );
      listItems = [];
    }
    inList = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (line.startsWith("# ")) {
      flushParagraph();
      flushList();
      const headingText = line.replace(/^#+\s*/, "");
      elements.push(
        <h1
          key={`h1-${elementKey++}`}
          className="text-3xl font-bold mb-6 mt-8 text-black dark:text-white first:mt-0"
        >
          {headingText}
        </h1>
      );
      continue;
    }

    if (line.startsWith("## ")) {
      flushParagraph();
      flushList();
      const headingText = line.replace(/^#+\s*/, "");
      elements.push(
        <h2
          key={`h2-${elementKey++}`}
          className="text-2xl font-bold mb-4 mt-8 text-black dark:text-white first:mt-0"
        >
          {headingText}
        </h2>
      );
      continue;
    }

    if (line.startsWith("### ")) {
      flushParagraph();
      flushList();
      const headingText = line.replace(/^#+\s*/, "");
      elements.push(
        <h3
          key={`h3-${elementKey++}`}
          className="text-xl font-semibold mb-3 mt-6 text-black dark:text-white first:mt-0"
        >
          {headingText}
        </h3>
      );
      continue;
    }

    if (line.match(/^[-*]\s+/)) {
      flushParagraph();
      if (!inList) {
        inList = true;
      }
      listItems.push(line);
      continue;
    }

    flushList();
    currentParagraph.push(line);
  }

  flushParagraph();
  flushList();

  return <div className="space-y-4">{elements}</div>;
}

const ScrollProgressSetterContext = createContext<
  ((progress: number) => void) | null
>(null);

export function BlogScrollbarWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [scrollProgress, setScrollProgress] = useState(0);

  return (
    <ScrollProgressContext.Provider value={scrollProgress}>
      <ScrollProgressSetterContext.Provider value={setScrollProgress}>
        {children}
      </ScrollProgressSetterContext.Provider>
    </ScrollProgressContext.Provider>
  );
}

export function BlogContentWithScrollbar({
  title,
  createdAt,
  content,
}: BlogContentWithScrollbarProps) {
  const setScrollProgress = useContext(ScrollProgressSetterContext);

  return (
    <ScrollArea.Root className="order-2 lg:order-1 lg:h-screen min-w-full">
      <ScrollArea.Viewport
        className="h-full w-full"
        onScrollCapture={(e) => {
          const el = e.currentTarget;
          const progress = el.scrollTop / (el.scrollHeight - el.clientHeight);
          setScrollProgress?.(
            isNaN(progress) ? 0 : Math.max(0, Math.min(1, progress))
          );
        }}
      >
        <main className="pt-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold flex gap-x-2 text-black dark:text-white tracking-tight inter-700">
              <span className="text-black-400 dark:text-green-500">*</span>
              {title}
            </h2>
            <Link
              href="/blog"
              className="flex items-center gap-x-2 text-gray-500 dark:text-gray-400 text-sm hover:text-black dark:hover:text-white transition-colors"
            >
              Back
              <Undo2 size={16} />
            </Link>
          </div>

          <div className="mb-6">
            <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-[0.15em]">
              {new Date(createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>

          <article className="prose prose-neutral dark:prose-invert max-w-none">
            {formatBlogContent(content)}
          </article>
        </main>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar className="hidden" orientation="vertical" />
    </ScrollArea.Root>
  );
}

export function BlogScrollbar() {
  return (
    <div className="hidden lg:flex items-center justify-end order-3">
      <BlogScrollbarInner />
    </div>
  );
}

function BlogScrollbarInner() {
  const scrollProgress = useContext(ScrollProgressContext);
  return <LensScrollbar scrollProgress={scrollProgress} />;
}
