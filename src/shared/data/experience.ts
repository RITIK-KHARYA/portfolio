export interface ExperienceAchievement {
  id: string;
  company: string;
  role: string;
  title: string;
  metric: string;
  website: string;
  description: string;
  category: 'performance' | 'code-quality' | 'engagement' | 'ui-ux' | 'optimization' | 'collaboration';
}

export const EXPERIENCE_DATA: ExperienceAchievement[] = [
  // Hooman-Digital
  {
    id: 'hooman-landing',
    company: 'Hooman-Digital',
    role: 'Full-stack Developer',
    title: 'Landing Pages',
    website: "https://hooman.digital/",
    metric: 'Redesign',
    description: 'Revamped and redesigned engineering landing pages with a focus on premium aesthetics',
    category: 'optimization',
  },
  {
    id: 'hooman-seo',
    company: 'Hooman-Digital',
    role: 'Full-stack Developer',
    title: 'Programmatic SEO',
    website: "https://hooman.digital/",
    metric: 'Lastmod',
    description: 'Implemented programmatic SEO and introduced lastmod in sitemap for better indexing',
    category: 'optimization',
  },
  {
    id: 'hooman-ux',
    company: 'Hooman-Digital',
    role: 'Full-stack Developer',
    title: 'Core Logic',
    website: "",
    metric: 'Fixed',
    description: 'Enhanced core functionalities and resolved complex rendering logic issues in high-traffic pages',
    category: 'ui-ux',
  },

  // KeizerWork – Edulume Project
  {
    id: 'keizerwork-api',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'API Performance',
    website: "https://edulume.com",
    metric: '~10x',
    description: 'Architected centralized API system and caching strategy, reducing latency by ~10x',
    category: 'performance',
  },
  {
    id: 'keizerwork-stability',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'UI Stability',
    website: "https://edulume.com",
    metric: 'Responsive',
    description: 'Ensured full cross-device responsiveness and minimized re-renders for stable UX',
    category: 'code-quality',
  },
  
  // YouthSpire
  {
    id: 'youthspire-ts',
    company: 'YouthSpire',
    role: 'Full-stack Developer',
    title: 'TS Migration',
    website: "https://youthspire.in",
    metric: '35%',
    description: 'Migrated JavaScript → TypeScript, reducing runtime errors by 35%',
    category: 'code-quality',
  },  
  {
    id: 'youthspire-media',
    company: 'YouthSpire',
    role: 'Full-stack Developer',
    title: 'Media Optimization',
    website: "https://youthspire.in",
    metric: 'Cloudinary',
    description: 'Integrated Cloudinary for scalable, auto-optimized image and video uploads',
    category: 'optimization',
  },
  {
    id: 'youthspire-api',
    company: 'YouthSpire',
    role: 'Full-stack Developer',
    title: 'TanStack Query',
    website: "https://youthspire.in",
    metric: '40% Less',
    description: 'Implemented intelligent caching, cutting redundant API calls by 40%',
    category: 'performance',
  },
  {
    id: 'youthspire-engage',
    company: 'YouthSpire',
    role: 'Full-stack Developer',
    title: 'Community UI',
    website: "https://youthspire.in",
    metric: '28%',
    description: 'Developed a community section with pagination, boosting engagement by ~28%',
    category: 'engagement',
  },

  // PlexyAi-Plura
  {
    id: 'plexy-ai-open',
    company: 'PlexyAi-Plura',
    role: 'Contributor',
    title: 'Open Source',
    website: "https://github.com/PlexyAi/Plura",
    metric: 'AI Dev',
    description: 'Contributed to a TS-heavy AI project, fixing bugs and optimizing workflows',
    category: 'code-quality',
  },
];

export const EXPERIENCE_COMPANIES = Array.from(
  new Set(EXPERIENCE_DATA.map((exp) => exp.company))
);
