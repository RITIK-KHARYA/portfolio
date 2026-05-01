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
    id: 'hooman-seo',
    company: 'Hooman-Digital',
    role: 'Full-stack Developer',
    title: 'SEO & Animations',
    website: "https://hooman.digital/",
    metric: 'SEO+',
    description: 'Implemented programmatic SEO and micro-animations, revamping landing pages',
    category: 'optimization',
  },
  {
    id: 'hooman-ux',
    company: 'Hooman-Digital',
    role: 'Full-stack Developer',
    title: 'Rendering Logic',
    website: "",
    metric: 'Fixed',
    description: 'Enhanced core functionalities and resolved complex rendering logic issues',
    category: 'ui-ux',
  },

  // KeizerWork – Edulume Project
  {
    id: 'keizerwork-perf',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'API Performance',
    website: "https://edulume.com",
    metric: '~10x',
    description: 'Architected centralized API call system reducing redundant requests',
    category: 'performance',
  },
  {
    id: 'keizerwork-stability',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'App Stability',
    website: "https://edulume.com",
    metric: 'Stable',
    description: 'Redesigned auth flows and minimized abnormal re-renders, enhancing UX',
    category: 'code-quality',
  },
  
  // YouthSpire
  {
    id: 'youthspire-ts',
    company: 'YouthSpire',
    role: 'Full-stack Developer',
    title: 'TypeScript Migration',
    website: "https://youthspire.in",
    metric: '35%',
    description: 'Migrated JavaScript → TypeScript, reducing runtime errors by 35%',
    category: 'code-quality',
  },  
  {
    id: 'youthspire-api',
    company: 'YouthSpire',
    role: 'Full-stack Developer',
    title: 'API Caching',
    website: "https://youthspire.in",
    metric: '~30%',
    description: 'Implemented TanStack Query, cutting API calls by 40% and latency by ~30%',
    category: 'performance',
  },
  {
    id: 'youthspire-engage',
    company: 'YouthSpire',
    role: 'Full-stack Developer',
    title: 'User Engagement',
    website: "https://youthspire.in",
    metric: '28%',
    description: 'Developed a dedicated community section, boosting user engagement by ~28%',
    category: 'engagement',
  },

  // PlexyAi-Plura
  {
    id: 'plexy-ai-bugs',
    company: 'PlexyAi-Plura',
    role: 'Contributor',
    title: 'Bug Fixes',
    website: "https://github.com/PlexyAi/Plura",
    metric: 'Bugs',
    description: 'Fixed bugs and optimized code in a TypeScript-heavy AI project',
    category: 'code-quality',
  },
  {
    id: 'plexy-ai-collab',
    company: 'PlexyAi-Plura',
    role: 'Contributor',
    title: 'Workflow',
    website: "https://github.com/PlexyAi/Plura",
    metric: 'Collab',
    description: 'Collaborated to streamline development workflows and UI issues',
    category: 'collaboration',
  },
];

export const EXPERIENCE_COMPANIES = Array.from(
  new Set(EXPERIENCE_DATA.map((exp) => exp.company))
);
