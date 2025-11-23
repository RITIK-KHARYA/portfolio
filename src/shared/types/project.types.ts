export interface Project {
  name: string;
  description: string;
  githubLink: string;
  projectLink: string;
  status?: string;
}

export interface TechStackItem {
  name: string;
  image: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

