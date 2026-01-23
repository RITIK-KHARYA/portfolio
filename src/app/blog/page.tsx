import { GitHubService } from "@/features/github";
import { GitHubContributionsResponse } from "@/shared/types";
import { VerticalDivider } from "@/components/layout/VerticalDivider";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { GitHubActivityProvider } from "@/components/layout/GitHubActivityProvider";
import Link from "next/link";
import { Undo2 } from "lucide-react";
import { BlogCard } from "@/features/blog";
import { getAllBlogPosts } from "@/shared/data/blog";
import type { Metadata } from "next";
import { SITE_METADATA } from "@/shared/constants/metadata";
import { getCollectionPageSchema } from "@/lib/schemas";

async function fetchData(): Promise<GitHubContributionsResponse> {
  try {
    const service = new GitHubService();
    return await service.getContributions();
  } catch (error) {
    console.error("Failed to fetch GitHub data:", error);
    return { data: { contributions: [] }, total: 0 };
  }
}

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Blog posts by Ritik Kharya about web development, learning experiences, travel, design thoughts, and optimizations. Read about my journey as a software engineer and fullstack developer.",
  openGraph: {
    title: "Blog | " + SITE_METADATA.title,
    description:
      "Blog posts by Ritik Kharya about web development, learning experiences, travel, design thoughts, and optimizations.",
    url: `${SITE_METADATA.url}/blog`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | " + SITE_METADATA.title,
    description:
      "Blog posts by Ritik Kharya about web development, learning experiences, travel, design thoughts, and optimizations.",
  },
  alternates: {
    canonical: `${SITE_METADATA.url}/blog`,
  },
};

export default async function Blog() {
  const data = await fetchData();
  const posts = getAllBlogPosts();

  const collectionSchema = getCollectionPageSchema(
    "Blog Posts",
    "Blog posts by Ritik Kharya about web development, learning experiences, travel, design thoughts, and optimizations.",
    `${SITE_METADATA.url}/blog`
  );

  return (
    <GitHubActivityProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <div className="min-h-screen bg-white dark:bg-neutral-950 text-black dark:text-white transition-colors">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[7fr_auto_3fr] gap-12">
            {/* Left Section - Scrollable */}
            <div className=" order-2 lg:order-1 lg:h-screen lg:overflow-y-auto max-w-full">
              <main className="pt-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl sm:text-3xl font-bold flex gap-x-2 mb-8 text-black dark:text-white tracking-tight inter-700">
                    <span className="text-black-400 dark:text-green-500">
                      *
                    </span>
                    Blog
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">
                    <Link href="/" className="flex items-center gap-x-2">
                      Home
                      <Undo2 size={16} />
                    </Link>
                  </p>
                </div>

                {posts.length > 0 ? (
                  <div className="grid grid-cols-1 lg:flex lg:flex-col lg:space-y-3 lg:w-full gap-4">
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

            {/* Vertical Divider */}
            <div
              className="hidden lg:block order-2"
              style={{ minHeight: "100vh" }}
            >
              <VerticalDivider />
            </div>

            {/* Right Section - Fixed */}
            <RightSidebar data={data} />
          </div>
        </div>
      </div>
    </GitHubActivityProvider>
  );
}
