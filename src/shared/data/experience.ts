export interface ExperienceAchievement {
  id: string;
  company: string;
  role: string;
  title: string;
  metric: string;
  website: string
  description: string;
  category: 'performance' | 'code-quality' | 'engagement' | 'ui-ux' | 'optimization' | 'collaboration';
}

export const EXPERIENCE_DATA: ExperienceAchievement[] = [
  // KeizerWork – Edulume Project
  {
    id: 'keizerwork',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'API Performance',
    website:"https://edulume.com",
    metric: '~10x',
    description: 'Architected centralized API call system reducing redundant requests',
    category: 'performance',
  },
  
  // YouthSpire
  {
    id: 'youthspire',
    company: 'YouthSpire',
    role: 'Frontend Developer',
    website: "https://youthspire.in",
    title: 'TypeScript Migration',
    metric: '35%',
    description: 'Migrated JavaScript → TypeScript, reducing runtime errors',
    category: 'code-quality',
  },  
  // PlexyAi-Plura
  {
    id: 'plexy-ai',
    company: 'PlexyAi-Plura',
    role: 'Contributor',
    title: 'Bug Fixes',
    website:"https://ritikdev.vercel.app",
    metric: 'Multiple',
    description: 'Fixed bugs and optimized existing code for reliability',
    category: 'code-quality',
  },
];

export const EXPERIENCE_COMPANIES = Array.from(
  new Set(EXPERIENCE_DATA.map((exp) => exp.company))
);

