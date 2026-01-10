export const ROUTES = {
  HOME: "/",
  BLOG: "/blog",
  PROJECTS: "/projects",
  EXPERIENCE: "/experience",
} as const;

export function getBlogRoute(slug: string): string {
  return `/blog/${slug}`;
}
