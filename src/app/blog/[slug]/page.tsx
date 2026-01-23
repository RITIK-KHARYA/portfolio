import { getBlogPostBySlug } from "@/shared/data/blog";
import { notFound } from "next/navigation";
import {
  BlogContentWithScrollbar,
  BlogScrollbar,
  BlogScrollbarWrapper,
} from "./BlogContentWithScrollbar";
import type { Metadata } from "next";
import { SITE_METADATA } from "@/shared/constants/metadata";
import { getArticleSchema } from "@/lib/schemas";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      url: `${SITE_METADATA.url}/blog/${slug}`,
      type: "article",
      publishedTime: post.createdAt,
      authors: [SITE_METADATA.author],
      images: [
        {
          url: `${SITE_METADATA.url}/og-image.png`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      creator: SITE_METADATA.twitterHandle,
      images: [`${SITE_METADATA.url}/og-image.png`],
    },
    alternates: {
      canonical: `${SITE_METADATA.url}/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleSchema = getArticleSchema(
    post.title,
    post.description,
    post.slug,
    post.createdAt
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <div className="min-h-screen bg-white dark:bg-neutral-950 text-black dark:text-white transition-colors">
        <div className="max-w-7xl mx-auto px-6 py-12">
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
    </>
  );
}
