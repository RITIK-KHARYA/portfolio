export const SITE_METADATA = {
  title: "Ritik Kharya",
  url: "https://ritikdev.vercel.app",
  twitterHandle: "@kharyaritik",
  githubHandle: "ritik-kharya",
  linkedinHandle: "ritikkharya",
  author: "Ritik Kharya",
  siteName: "Ritik Kharya Portfolio",
  /**
   * Single source of truth for age. Every age claim in the site derives from
   * this via `getAge()`, so this is the only date to maintain.
   */
  birthDate: "2005-01-01",
  /**
   * Social card. Must be a real 1200x630 PNG; social platforms reject
   * anything else and will silently drop the preview.
   */
  ogImage: "/og-image.png",
  ogImageWidth: 1200,
  ogImageHeight: 630,
} as const;

/**
 * Computes age in whole years, accounting for whether the birthday has
 * already passed this calendar year. Avoids the classic off-by-one where a
 * January birthday reports as a year too old for most of December.
 */
export function getAge(birthDate: string = SITE_METADATA.birthDate): number {
  const [year, month, day] = birthDate.split("-").map(Number);
  const today = new Date();

  let age = today.getFullYear() - year;

  const hasHadBirthday =
    today.getMonth() + 1 > month ||
    (today.getMonth() + 1 === month && today.getDate() >= day);

  if (!hasHadBirthday) age -= 1;

  return age;
}

/**
 * Built on demand rather than cached at module scope, so a long-lived server
 * process cannot keep serving a stale age past your birthday.
 */
export function getSiteDescription(): string {
  return `Portfolio of Ritik Kharya - ${getAge()}-year-old CS undergrad student, fullstack developer, and software engineer. Building modern web applications with Next.js, React, and TypeScript. Sharing projects, blog posts, and experiences in web development.`;
}