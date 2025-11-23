import { Project } from "@/shared/types";

export const MY_PROJECTS: Project[] = [
  {
    name: "Diarycover",
    description:
      "A microblogging website which allows you to share your thoughts and connect with people around world",
    githubLink: "https://github.com/RITIK-KHARYA/diary",
    projectLink: "https://diarycover.vercel.app",
  },
  {
    name: "Getty",
    description:
      "Chatting website allows users to make friends and connect with people around the world",
    githubLink: "https://github.com/RITIK-KHARYA/getty-2.O-",
    projectLink: "https://getty.vercel.app",
    status: "...Building",
  },
  {
    name: "Plura",
    description:
      "Plura creates AI agents to automate tasks and interact consistently across platforms.",
    githubLink: "https://github.com/ritik-kharya/plura",
    projectLink: "https://Plura.pro",
  },
  {
    name: "Plura-docs",
    description: "Website related the documentations app for Plura & SDKs.",
    githubLink: "https://github.com/plura-ai/docs",
    projectLink: "https://docs.plura.pro",
  },
] as const;

export const CLIENT_PROJECTS: Project[] = [
  {
    name: "Youthspire",
    description:
      "A community platform tailored for young individuals passionate about Web3 and Blockchain technologies.",
    githubLink: "https://github.com/ritik-kharya/youthspire",
    projectLink: "https://youthspire.in",
  },
] as const;

