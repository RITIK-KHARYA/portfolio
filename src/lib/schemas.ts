import { SITE_METADATA } from "@/shared/constants/metadata";

export interface PersonSchema {
  "@context": string;
  "@type": string;
  name: string;
  url: string;
  jobTitle?: string;
  description?: string;
  sameAs?: string[];
  image?: string;
  gender?: string;
  knowsAbout?: string[];
  alumniOf?: {
    "@type": string;
    name: string;
  };
}

export interface ArticleSchema {
  "@context": string;
  "@type": string;
  headline: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  author: {
    "@type": string;
    name: string;
    url: string;
  };
  publisher: {
    "@type": string;
    name: string;
    url: string;
  };
  mainEntityOfPage: {
    "@type": string;
    "@id": string;
  };
}

export interface ItemListSchema {
  "@context": string;
  "@type": string;
  name: string;
  description: string;
  itemListElement: Array<{
    "@type": string;
    position: number;
    name: string;
    description?: string;
    url?: string;
  }>;
}

export interface CollectionPageSchema {
  "@context": string;
  "@type": string;
  name: string;
  description: string;
  url: string;
  mainEntity: {
    "@type": string;
    "@id": string;
  };
}

export function getPersonSchema(): PersonSchema {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_METADATA.author,
    url: SITE_METADATA.url,
    jobTitle: "Software Engineer & Fullstack Developer",
    description: SITE_METADATA.description,
    gender: "Male",
    knowsAbout: [
      "Software Engineering",
      "Fullstack Development",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Web Design",
    ],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Computer Science Undergrad",
    },
    sameAs: [
      `https://twitter.com/${SITE_METADATA.twitterHandle.replace("@", "")}`,
      `https://github.com/${SITE_METADATA.twitterHandle.replace("@", "")}`,
      "https://linkedin.com/in/ritikkharya",
    ],
    image: `${SITE_METADATA.url}/itsmebitch.jpg`,
  };
}

export function getArticleSchema(
  title: string,
  description: string,
  slug: string,
  publishedDate: string,
  modifiedDate?: string
): ArticleSchema {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: description,
    image: `${SITE_METADATA.url}/og-image.png`,
    datePublished: publishedDate,
    dateModified: modifiedDate || publishedDate,
    author: {
      "@type": "Person",
      name: SITE_METADATA.author,
      url: SITE_METADATA.url,
    },
    publisher: {
      "@type": "Person",
      name: SITE_METADATA.author,
      url: SITE_METADATA.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_METADATA.url}/blog/${slug}`,
    },
  };
}

export function getItemListSchema(
  items: Array<{ name: string; description?: string; url?: string }>
): ItemListSchema {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Projects by Ritik Kharya",
    description: "A collection of software projects and web applications",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      description: item.description,
      url: item.url,
    })),
  };
}

export function getCollectionPageSchema(
  name: string,
  description: string,
  url: string
): CollectionPageSchema {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: name,
    description: description,
    url: url,
    mainEntity: {
      "@type": "ItemList",
      "@id": url,
    },
  };
}
