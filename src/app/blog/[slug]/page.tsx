import { GitHubActivityProvider } from "@/components/layout/GitHubActivityProvider";
import { getBlogPostBySlug } from "@/shared/data/blog";
import { notFound } from "next/navigation";
import {
  BlogContentWithScrollbar,
  BlogScrollbar,
  BlogScrollbarWrapper,
} from "./BlogContentWithScrollbar";

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (

      <div className="min-h-screen bg-white dark:bg-neutral-950 text-black dark:text-white transition-colors">
        <div className="max-w-7xl mx-auto px-6 sm:px-6= py-12">
          <BlogScrollbarWrapper>
            <div className="grid grid-cols-1 lg:grid-cols-[10fr_auto_0fr] gap-12">
              <BlogContentWithScrollbar
                title={post.title}
                createdAt={post.createdAt}
                content={post.content}
              />
              <BlogScrollbar />
            </div>
          </BlogScrollbarWrapper>
        </div>
      </div>

  );
}
