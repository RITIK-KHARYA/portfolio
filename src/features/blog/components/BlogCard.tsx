import Link from "next/link";
import { BlogPost } from "@/shared/types";
import { getBlogRoute } from "@/shared/constants/routes";
import { cn } from "@/lib/utils";

interface BlogCardProps {
  post: BlogPost;
  /** Set by the keyboard navigator when this card is the current selection. */
  active?: boolean;
  /** Highlight this card when it matches the search query */
  highlight?: boolean;
}

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
});

const TIME_PATTERN = /T(\d{2}):(\d{2})/;

/**
 * `new Date("2025-01-15")` is parsed as UTC midnight, which renders as the
 * previous day for any server behind UTC. Building the date from its parts in
 * local time keeps the day the author actually wrote on.
 */
function parseDate(value: string): Date {
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2}))?/.exec(value);

  if (!match) return new Date(value);

  const [, year, month, day, hours, minutes] = match;
  return new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hours ?? 0),
    Number(minutes ?? 0),
  );
}

export function BlogCard({
  post,
  active = false,
  highlight = false,
}: BlogCardProps) {
  const date = parseDate(post.createdAt);
  const time = TIME_PATTERN.exec(post.createdAt);

  return (
    <Link
      href={getBlogRoute(post.slug)}
      className={cn(
        "group relative flex items-start gap-4 rounded-none bg-transparent px-6 py-5 transition-colors duration-300 border border-transparent",
        "focus-visible:outline-none",
        highlight
          ? "border-2 border-green-500"
          : active
            ? "border-neutral-400 dark:border-neutral-700"
            : "hover:border-neutral-300 dark:hover:border-neutral-700",
      )}
    >
      {/* Font notes: Using font-mono for technical/code-like aesthetic.
           Text sizes: title at text-sm (14px), date at text-[11px], time at text-[10px] for hierarchy.
           Color contrast: black/neutral-100 for title (high contrast), muted neutrals for date/time (secondary info).
           Tracking: tight for compact, aligned look. Tabular-nums for date alignment. */}

      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 left-0 w-0.5 rounded-full bg-green-500 transition-opacity duration-500",
          active ? "opacity-100" : "opacity-0 group-hover:opacity-100",
        )}
      />

      <div className="relative z-10 flex shrink-0 flex-col items-start gap-1 text-left">
        <time
          dateTime={post.createdAt}
          className="font-mono text-[11px] tracking-tight text-neutral-500 tabular-nums transition-colors duration-300 group-hover:text-neutral-900 dark:text-gray-500 dark:group-hover:text-neutral-200"
        >
          {dateFormatter.format(date)}
        </time>

        {time && (
          <span className="font-mono text-[10px] tabular-nums text-neutral-400 dark:text-neutral-600">
            {timeFormatter.format(date)}
          </span>
        )}
      </div>

      <div className="relative z-10 min-w-0">
        <h3 className="font-mono text-sm font-semibold tracking-tight text-black transition-colors duration-300 group-hover:text-green-600 group-hover:translate-x-1 dark:text-neutral-100 dark:group-hover:text-green-400">
          {post.title}
        </h3>
      </div>
    </Link>
  );
}
