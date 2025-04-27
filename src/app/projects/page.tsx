import Header from "@/components/Header";
import GitHub from "@/components/logos/github";
import { ArrowUpRight } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      ProjectName: "Diarycover",
      ProjectDescription:
        "A microblogging website which allows you to share your thoughts and connect with people around world",
      GithubLink: "https://github.com/ritik-kharya/diary",
      ProjectLink: "https://diarycover.vercel.app",
    },
    {
      ProjectName: "Getty",
      ProjectDescription:
        "Chatting website allows users to make friends and connect with people around the world",
      GithubLink: "https://github.com/RITIK-KHARYA/getty-2.O-",
      ProjectLink: "https://getty.vercel.app",
      status: "...Building",
    },
    {
      ProjectName: "YouthSpire",
      ProjectDescription:
        " A community platform tailored for young individuals passionate about Web3 and Blockchain technologies, Developed the community section",
      GithubLink: "https://github.com/ritik-kharya/youthspire",
      ProjectLink: "https://youthspire.in",
    },
    {
      ProjectName: "Plura",
      ProjectDescription:
        "Plura creates AI agents to automate tasks and interact consistently across platforms.",
      GithubLink: "https://github.com/ritik-kharya/plura",
      ProjectLink: "https://Plura.pro",
    },
    {
      ProjectName: "Plura-docs",
      ProjectDescription:
        "Website related the documentations app for Plura & SDKs.",
      GithubLink: "https://github.com/plura-ai/docs",
      ProjectLink: "https://docs.plura.pro",
    },
  ];

  return (
    <div className="min-h-screen bg-transparent text-white p-8 max-w-3xl mx-auto">
      <Header />
      <main>
        <h1 className="text-4xl font-bold mb-8">projects</h1>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="border border-gray-800 p-6 rounded-lg hover:shadow-xl hover:border-neutral-300 transition-all duration-300 ease-in-out hover:text-orange-300"
            >
              <h2 className="text-xl font-bold mb-2 flex justify-between items-center">
                <p className="">{project.ProjectName} </p>
                {project.ProjectLink && (
                  <a
                    href={project.ProjectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:underline"
                  >
                    <ArrowUpRight />
                  </a>
                )}
              </h2>
              <p className="text-gray-300 mb-4">{project.ProjectDescription}</p>
              <div className="flex space-x-4 items-center justify-between">
                <a
                  href={project.GithubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  <GitHub />
                </a>
                {project.status && (
                  <span className="text-sm text-yellow-400 animate-pulse ">
                    {project.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
