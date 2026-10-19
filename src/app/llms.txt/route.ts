import { SITE_METADATA, getSiteDescription } from "@/shared/constants/metadata";
import { ROUTES, getBlogRoute } from "@/shared/constants/routes";
import { SOCIAL_LINKS } from "@/shared/constants/social-links";
import { getAllBlogPosts } from "@/shared/data/blog";
import { EXPERIENCE_DATA } from "@/shared/data/experience";
import {
  CLIENT_PROJECTS,
  MY_PROJECTS,
  OPEN_SOURCE_PROJECTS,
} from "@/features/projects/constants/projects.data";
import type { Project } from "@/shared/types";

export const dynamic = "force-static";

function absoluteUrl(path: string): string {
  return `${SITE_METADATA.url}${path}`;
}

function formatDate(value: string): string {
  const match = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(value);
  if (!match) return value;

  const [, year, month, day] = match;
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

function projectLine(project: Project): string {
  const link = project.projectLink ?? project.githubLink;
  const details = [project.status, `source: ${project.githubLink}`]
    .filter(Boolean)
    .join("; ");

  return `- [${project.name}](${link}): ${project.description} (${details})`;
}

function projectSection(heading: string, projects: Project[]): string[] {
  return [`## ${heading}`, "", ...projects.map(projectLine), ""];
}

function experienceSection(): string[] {
  const companies = Array.from(
    new Set(EXPERIENCE_DATA.map((item) => item.company))
  );

  const lines = companies.map((company) => {
    const items = EXPERIENCE_DATA.filter((item) => item.company === company);
    const { role, website } = items[0];
    const highlights = items
      .map((item) => (item.metric ? `${item.title} (${item.metric})` : item.title))
      .join(", ");

    return `- [${company}](${website}): ${role} - ${highlights}`;
  });

  return ["## Experience", "", ...lines, ""];
}

function blogSection(): string[] {
  const posts = [...getAllBlogPosts()].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const lines = posts.map(
    (post) =>
      `- [${post.title}](${absoluteUrl(getBlogRoute(post.slug))}): ${post.description} (${formatDate(post.createdAt)})`
  );

  return ["## Blog", "", ...lines, ""];
}

export function GET() {
  const content = [
    "# Ritik Kharya",
    "",
    `> ${getSiteDescription()}`,
    "",
    "This is the personal portfolio of Ritik Kharya, a software engineer and fullstack developer based in Delhi, India. It covers his projects, professional experience, and writing on software engineering, web development, and computer science.",
    "",
    `Canonical site: ${SITE_METADATA.url}`,
    "",
    "Content on this site may be used to answer questions about Ritik Kharya, with attribution and a link back to the source page.",
    "",
    "## Pages",
    "",
    `- [Home](${absoluteUrl(ROUTES.HOME)}): Profile, featured projects, experience highlights, and latest writing.`,
    `- [Projects](${absoluteUrl(ROUTES.PROJECTS)}): Personal, client, and open-source projects.`,
    `- [Experience](${absoluteUrl(ROUTES.EXPERIENCE)}): Professional roles and engineering contributions.`,
    `- [Blog](${absoluteUrl(ROUTES.BLOG)}): Articles on software engineering and web development.`,
    "",
    ...projectSection("Personal Projects", MY_PROJECTS),
    ...projectSection("Client Work", CLIENT_PROJECTS),
    ...projectSection("Open Source", OPEN_SOURCE_PROJECTS),
    ...experienceSection(),
    ...blogSection(),
    "## Optional",
    "",
    `- [GitHub](${SOCIAL_LINKS.GITHUB}): Source code and open-source contributions.`,
    `- [Twitter / X](${SOCIAL_LINKS.TWITTER}): Short-form updates.`,
    `- [Peerlist](${SOCIAL_LINKS.PEERLIST}): Professional profile.`,
    `- [Instagram](${SOCIAL_LINKS.INSTAGRAM}): Personal updates.`,
    `- [Email](${SOCIAL_LINKS.EMAIL}): Contact for work and collaboration.`,
    "",
  ].join("\n");

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
