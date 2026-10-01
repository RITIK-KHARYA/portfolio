export type ExperienceCategory =
  | 'performance'
  | 'code-quality'
  | 'engagement'
  | 'ui-ux'
  | 'optimization'
  | 'collaboration';

export interface ExperienceAchievement {
  id: string;
  company: string;
  role: string;
  title: string;
  /** Numeric claim rendered large, e.g. '~10x', '35%'. Omit when there is no number. */
  metric?: string;
  /** Short word shown in place of a metric, e.g. 'Redesign'. Omit when metric is present. */
  label?: string;
  website: string;
  description: string;
  category: ExperienceCategory;
}

export const EXPERIENCE_DATA: ExperienceAchievement[] = [
  // Hooman-Digital
  {
    id: 'hooman-landing',
    company: 'Hooman-Digital',
    role: 'Full-stack Developer',
    title: 'Landing Pages',
    label: 'Redesign',
    website: 'https://hooman.digital/',
    description:
      'Revamped and redesigned engineering landing pages with a focus on premium aesthetics.',
    category: 'ui-ux',
  },
  {
    id: 'hooman-seo',
    company: 'Hooman-Digital',
    role: 'Full-stack Developer',
    title: 'Programmatic SEO',
    metric: '~2X',
    website: 'https://hooman.digital/',
    description:
      'Implemented programmatic SEO that improved search visibility by roughly 2X.',
    category: 'optimization',
  },
  {
    id: 'hooman-animation',
    company: 'Hooman-Digital',
    role: 'Full-stack Developer',
    title: 'Micro-animations',
    label: 'SVG',
    website: 'https://hooman.digital/',
    description:
      'Introduced micro-animations and hand-built SVG animation across the marketing pages.',
    category: 'ui-ux',
  },
  {
    id: 'hooman-lastmod',
    company: 'Hooman-Digital',
    role: 'Full-stack Developer',
    title: 'Sitemap Lastmod',
    label: 'SEO',
    website: 'https://hooman.digital/',
    description:
      'Added lastmod values to generated sitemaps so crawlers could pick up content changes faster.',
    category: 'optimization',
  },
  {
    id: 'hooman-fixes',
    company: 'Hooman-Digital',
    role: 'Full-stack Developer',
    title: 'Core Logic',
    label: 'Fixed',
    website: 'https://hooman.digital/',
    description:
      'Enhanced core functionality and fixed broken behaviour and rendering issues across the site.',
    category: 'code-quality',
  },

  // KeizerWork – Edulume Project
  {
    id: 'keizerwork-api',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'Centralized API',
    metric: '~10x',
    website: 'https://edulume.com',
    description:
      'Architected a centralized API call system that eliminated redundant requests, improving performance roughly 10X.',
    category: 'performance',
  },
  {
    id: 'keizerwork-caching',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'Caching Strategy',
    label: 'Latency',
    website: 'https://edulume.com',
    description:
      'Implemented a caching strategy that cut page load latency significantly on repeat visits.',
    category: 'performance',
  },
  {
    id: 'keizerwork-auth',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'Auth Flows',
    label: 'Redesign',
    website: 'https://edulume.com',
    description:
      'Redesigned the authentication flows for a smoother user experience and higher reliability.',
    category: 'ui-ux',
  },
  {
    id: 'keizerwork-responsive',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'Cross-device UI',
    label: 'Pixel Perfect',
    website: 'https://edulume.com',
    description:
      'Ensured full cross-device responsiveness with pixel-perfect UI across every screen size.',
    category: 'ui-ux',
  },
  {
    id: 'keizerwork-rerenders',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'Re-renders',
    label: 'Minimized',
    website: 'https://edulume.com',
    description:
      'Minimized abnormal re-renders, improving both runtime performance and code maintainability.',
    category: 'performance',
  },
  {
    id: 'keizerwork-bugs',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'Codebase Health',
    label: 'Stability',
    website: 'https://edulume.com',
    description:
      'Fixed recurring bugs and enhanced code maintainability for long-term stability.',
    category: 'code-quality',
  },

  // YouthSpire
  {
    id: 'youthspire-ts',
    company: 'YouthSpire',
    role: 'Full-stack Developer',
    title: 'TS Migration',
    metric: '35%',
    website: 'https://youthspire.in',
    description:
      'Migrated JavaScript to TypeScript, enhancing maintainability and reducing runtime errors by 35%.',
    category: 'code-quality',
  },
  {
    id: 'youthspire-media',
    company: 'YouthSpire',
    role: 'Full-stack Developer',
    title: 'Media Pipeline',
    label: 'Cloudinary',
    website: 'https://youthspire.in',
    description:
      'Integrated Cloudinary for scalable image and video uploads with automatic optimization.',
    category: 'optimization',
  },
  {
    id: 'youthspire-community',
    company: 'YouthSpire',
    role: 'Full-stack Developer',
    title: 'Community Section',
    metric: '28%',
    website: 'https://youthspire.in',
    description:
      'Developed a dedicated community section with proper pagination, boosting user engagement by roughly 28%.',
    category: 'engagement',
  },
  {
    id: 'youthspire-query',
    company: 'YouthSpire',
    role: 'Full-stack Developer',
    title: 'TanStack Query',
    metric: '40% Less',
    website: 'https://youthspire.in',
    description:
      'Implemented TanStack Query with intelligent caching, cutting redundant API calls by 40%.',
    category: 'performance',
  },
  {
    id: 'youthspire-latency',
    company: 'YouthSpire',
    role: 'Full-stack Developer',
    title: 'API Latency',
    metric: '30% Less',
    website: 'https://youthspire.in',
    description:
      'Optimized API calls through centralized API management, reducing overall latency by roughly 30%.',
    category: 'performance',
  },
  {
    id: 'youthspire-ui',
    company: 'YouthSpire',
    role: 'Full-stack Developer',
    title: 'UI & UX',
    label: 'Redesign',
    website: 'https://youthspire.in',
    description:
      'Redesigned the UI and resolved major UX bottlenecks, improving user retention and satisfaction.',
    category: 'ui-ux',
  },
  {
    id: 'youthspire-responsive',
    company: 'YouthSpire',
    role: 'Full-stack Developer',
    title: 'Responsive',
    label: 'Tailwind',
    website: 'https://youthspire.in',
    description:
      'Made the platform fully responsive across all devices using Tailwind CSS.',
    category: 'ui-ux',
  },
  {
    id: 'youthspire-architecture',
    company: 'YouthSpire',
    role: 'Full-stack Developer',
    title: 'Architecture',
    label: 'Refactor',
    website: 'https://youthspire.in',
    description:
      'Maintained and restructured the codebase for long-term scalability and cleaner architecture.',
    category: 'code-quality',
  },

  // PlexyAi-Plura
  {
    id: 'plexy-ai-open',
    company: 'PlexyAi-Plura',
    role: 'Contributor',
    title: 'Open Source',
    label: 'AI Dev',
    website: 'https://github.com/PlexyAi/Plura',
    description:
      'Contributed to a TypeScript-heavy AI agent platform, fixing bugs and optimizing workflows.',
    category: 'code-quality',
  },
];

export const EXPERIENCE_COMPANIES = Array.from(
  new Set(EXPERIENCE_DATA.map((exp) => exp.company))
);

/** Pulls the numeric part out of a metric like '~10x' or '40% Less'. Null when absent. */
export function getMetricPercentage(metric?: string): number | null {
  if (!metric) return null;

  const numeric = parseFloat(metric.replace(/[^0-9.]/g, ''));
  if (Number.isNaN(numeric) || numeric <= 0) return null;

  return numeric <= 100 ? numeric : null;
}