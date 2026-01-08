export interface SocialLinkData {
  platform: string;
  username: string;
  description?: string;
  url: string;
  theme: "github" | "twitter" | "email" | "peerlist" | "instagram";
}

export const SOCIAL_DATA: Record<string, SocialLinkData> = {
  GITHUB: {
    platform: "GitHub",
    username: "@ritik-kharya",
    description: "Check out my code repositories",
    url: "https://github.com/ritik-kharya",
    theme: "github",
  },
  TWITTER: {
    platform: "Twitter",
    username: "@kharyaritik",
    description: "Follow me for tech updates",
    url: "https://x.com/kharyaritik",
    theme: "twitter",
  },
  EMAIL: {
    platform: "Email",
    username: "ritikkharya05@gmail.com",
    description: "Let's get in touch",
    url: "mailto:ritikkharya05@gmail.com",
    theme: "email",
  },
  PEERLIST: {
    platform: "Peerlist",
    username: "@ritikkharya",
    description: "View my professional profile",
    url: "https://peerlist.io/ritikkharya",
    theme: "peerlist",
  },
  INSTAGRAM: {
    platform: "Instagram",
    username: "@_ritik.kharya_",
    description: "See my daily life updates",
    url: "https://instagram.com/_ritik.kharya_",
    theme: "instagram",
  },
} as const;

