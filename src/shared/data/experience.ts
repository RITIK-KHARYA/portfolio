export interface ExperienceAchievement {
  id: string;
  company: string;
  role: string;
  title: string;
  metric: string;
  description: string;
  category: 'performance' | 'code-quality' | 'engagement' | 'ui-ux' | 'optimization' | 'collaboration';
}

export const EXPERIENCE_DATA: ExperienceAchievement[] = [
  // KeizerWork – Edulume Project
  {
    id: 'keizerwork-1',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'API Performance',
    metric: '~10x',
    description: 'Architected centralized API call system reducing redundant requests',
    category: 'performance',
  },
  {
    id: 'keizerwork-2',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'Page Load',
    metric: 'Significant',
    description: 'Implemented caching strategy that reduced page load latency',
    category: 'performance',
  },
  {
    id: 'keizerwork-3',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'Authentication',
    metric: 'Enhanced',
    description: 'Redesigned authentication flows for smoother user experience',
    category: 'ui-ux',
  },
  {
    id: 'keizerwork-4',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'Responsiveness',
    metric: '100%',
    description: 'Ensured full cross-device responsiveness and pixel-perfect UI',
    category: 'ui-ux',
  },
  {
    id: 'keizerwork-5',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'Code Quality',
    metric: 'Improved',
    description: 'Fixed recurring bugs and enhanced code maintainability',
    category: 'code-quality',
  },
  {
    id: 'keizerwork-6',
    company: 'KeizerWork – Edulume Project',
    role: 'Frontend Developer',
    title: 'Re-renders',
    metric: 'Minimized',
    description: 'Minimized abnormal re-renders, enhancing maintainability',
    category: 'optimization',
  },
  
  // YouthSpire
  {
    id: 'youthspire-1',
    company: 'YouthSpire',
    role: 'Frontend Developer',
    title: 'TypeScript Migration',
    metric: '35%',
    description: 'Migrated JavaScript → TypeScript, reducing runtime errors',
    category: 'code-quality',
  },
  {
    id: 'youthspire-2',
    company: 'YouthSpire',
    role: 'Frontend Developer',
    title: 'Media Uploads',
    metric: 'Scalable',
    description: 'Integrated Cloudinary for scalable image & video uploads',
    category: 'optimization',
  },
  {
    id: 'youthspire-3',
    company: 'YouthSpire',
    role: 'Frontend Developer',
    title: 'User Engagement',
    metric: '~28%',
    description: 'Developed community section, boosting user engagement',
    category: 'engagement',
  },
  {
    id: 'youthspire-4',
    company: 'YouthSpire',
    role: 'Frontend Developer',
    title: 'API Calls',
    metric: '40%',
    description: 'Implemented TanStack Query with intelligent caching',
    category: 'performance',
  },
  {
    id: 'youthspire-5',
    company: 'YouthSpire',
    role: 'Frontend Developer',
    title: 'Latency',
    metric: '~30%',
    description: 'Optimized API calls and reduced overall latency',
    category: 'performance',
  },
  {
    id: 'youthspire-6',
    company: 'YouthSpire',
    role: 'Frontend Developer',
    title: 'UX Improvements',
    metric: 'Enhanced',
    description: 'Redesigned UI & resolved major UX bottlenecks',
    category: 'ui-ux',
  },
  {
    id: 'youthspire-7',
    company: 'YouthSpire',
    role: 'Frontend Developer',
    title: 'Responsiveness',
    metric: '100%',
    description: 'Made the platform fully responsive across all devices',
    category: 'ui-ux',
  },
  {
    id: 'youthspire-8',
    company: 'YouthSpire',
    role: 'Frontend Developer',
    title: 'Codebase',
    metric: 'Restructured',
    description: 'Maintained and restructured codebase for scalability',
    category: 'code-quality',
  },
  
  // PlexyAi-Plura
  {
    id: 'plexyai-1',
    company: 'PlexyAi-Plura',
    role: 'Contributor',
    title: 'Bug Fixes',
    metric: 'Multiple',
    description: 'Fixed bugs and optimized existing code for reliability',
    category: 'code-quality',
  },
  {
    id: 'plexyai-2',
    company: 'PlexyAi-Plura',
    role: 'Contributor',
    title: 'Collaboration',
    metric: 'Streamlined',
    description: 'Collaborated with contributors to streamline workflows',
    category: 'collaboration',
  },
  {
    id: 'plexyai-3',
    company: 'PlexyAi-Plura',
    role: 'Contributor',
    title: 'Open Source',
    metric: 'TypeScript',
    description: 'Hands-on involvement in TypeScript-heavy, AI-focused project',
    category: 'code-quality',
  },
  {
    id: 'plexyai-4',
    company: 'PlexyAi-Plura',
    role: 'Contributor',
    title: 'User Experience',
    metric: 'Enhanced',
    description: 'Enhanced user experience and interface issues',
    category: 'ui-ux',
  },
];

export const EXPERIENCE_COMPANIES = Array.from(
  new Set(EXPERIENCE_DATA.map((exp) => exp.company))
);

