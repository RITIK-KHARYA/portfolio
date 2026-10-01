import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { BlogCard, BlogHeroCube } from "@/features/blog";
import { getAllBlogPosts } from "@/shared/data/blog";
import { ROUTES } from "@/shared/constants/routes";
import { SITE_METADATA } from "@/shared/constants/metadata";
import { getCollectionPageSchema } from "@/lib/schemas";

export const dynamic = "force-dynamic";

const DESCRIPTION =
  "Writing about learning, experiences, travel, design thoughts and optimizations.";

export const metadata: Metadata = {
  title: "Blog",
  description: `${DESCRIPTION} Read about my journey as a software engineer and fullstack developer.`,
  openGraph: {
    title: "Blog | " + SITE_METADATA.title,
    description: DESCRIPTION,
    url: `${SITE_METADATA.url}${ROUTES.BLOG}`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | " + SITE_METADATA.title,
    description: DESCRIPTION,
  },
  alternates: {
    canonical: `${SITE_METADATA.url}${ROUTES.BLOG}`,
  },
};

export default function BlogPage() {
  const posts = getAllBlogPosts();

  const collectionSchema = getCollectionPageSchema(
    "Blog Posts",
    `${DESCRIPTION} Read about my journey as a software engineer and fullstack developer.`,
    `${SITE_METADATA.url}${ROUTES.BLOG}`
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <div className="min-h-screen bg-white dark:bg-neutral-950 text-black dark:text-white transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <header className="relative isolate flex min-h-[60vh] flex-col justify-end overflow-hidden pb-16 pt-24">
            <BlogHeroCube />

            <div className="relative z-10">
              <Link
                href={ROUTES.HOME}
                className="group mb-8 inline-flex items-center gap-2 font-mono text-xs tracking-tight text-gray-500 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
              >
                <ArrowLeft
                  size={14}
                  aria-hidden="true"
                  className="transition-transform group-hover:-translate-x-1"
                />
                home
              </Link>

              <h1 className="flex items-baseline gap-x-3 text-4xl font-bold tracking-tight sm:text-6xl">
                <span className="text-black-400 dark:text-green-500">*</span>
                Writing
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base dark:text-gray-400">
                {DESCRIPTION} Mostly about learning in public, the projects
                that did not work, and the occasional strong opinion about CSS.
              </p>
            </div>
          </header>

          <main className="pb-24 pt-12">
            {posts.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {posts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <p className="text-gray-600 dark:text-gray-400">
                No blog posts yet. Check back soon!
              </p>
            )}
          </main>
        </div>
      </div>
    </>
  );
}