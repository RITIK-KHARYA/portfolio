import { TechStackMarquee, ProjectSwitchTabs } from "@/features/projects";
import { FEATURED_PROJECTS } from "@/features/projects/constants/projects.data";
import { GitHubService, fetchRepoStars, getRepoSlug } from "@/features/github";
import {
  GitHubContributionsResponse,
  GitHubStarsResponse,
} from "@/shared/types";
import { NameSection } from "@/components/layout/NameSection";
import { VerticalDivider } from "@/components/layout/VerticalDivider";
import { GitHubActivityProvider } from "@/components/layout/GitHubActivityProvider";
import { GitHubActivitySection } from "@/components/layout/GitHubActivitySection";
import { RightSidebar } from "@/components/layout/RightSidebar";
import HomeExperienceSection from "@/components/experience/HomeExperienceSection";
import { BlogCard } from "@/features/blog";
import { getAllBlogPosts } from "@/shared/data/blog";

async function fetchData(): Promise<GitHubContributionsResponse> {
  const service = new GitHubService();
  try {
    return await service.getContributions();
  } catch {
    return { data: { contributions: [] }, total: 0 };
  }
}

async function fetchStars(): Promise<GitHubStarsResponse> {
  const repos = Object.values(FEATURED_PROJECTS)
    .flat()
    .map((project) => getRepoSlug(project.githubLink))
    .filter((repo): repo is string => repo !== null);

  try {
    return await fetchRepoStars(repos);
  } catch {
    return {};
  }
}

export const dynamic = "force-dynamic";

export default async function Home() {
  const [data, stars] = await Promise.all([fetchData(), fetchStars()]);
  const topBlogs = getAllBlogPosts().slice(0, 2);

  return (
    <GitHubActivityProvider>
      <main className="min-h-screen bg-white dark:bg-neutral-950 text-black dark:text-white">
        {/* ONLY top + bottom spacing */}
        <div className="max-w-7xl mx-auto my-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_360px] gap-12">
            {/* Left */}
            <section className="lg:h-screen lg:overflow-y-auto py-12">
              <NameSection />

              <p className="mt-0 mb-12 w-full text-sm sm:text-base leading-relaxed text-gray-600 dark:text-gray-400">
                I&apos;m a 20 y/o cs undergrad student. I love building things and
                solving problems. Mostly living in the terminal, building cool
                websites, learning CS theory, typing on monkeytype, watching
                movies, or stalking designers 🤠.
              </p>

              <GitHubActivitySection data={data.data} total={data.total} />

            

              <div className="mt-12">
                <TechStackMarquee />
              </div>

                <HomeExperienceSection />
                {/* <ExperienceHighlightCards /> */}

              <div className="mt-12">
                <ProjectSwitchTabs stars={stars} />
              </div>

              {/* NO extra bottom padding */}
              <div className="mt-12">
                <h2 className="text-xl sm:text-2xl font-bold mb-2">
                  <span className="text-gray-400 dark:text-gray-500">*</span>{" "}
                  Blogs
                </h2>
                <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                  Writing about learning, experiences, travel, design thoughts
                  and optimizations.
                </p>
                <div className="mt-6 grid grid-cols-1 gap-4">
                  {topBlogs.map((post) => (
                    <BlogCard key={post.id} post={post} />
                  ))}
                </div>
              </div>
            </section>

            {/* Divider */}
            <div className="hidden lg:block">
              <VerticalDivider />
            </div>

            {/* Right — FIXED & NON-SCROLLABLE */}
            <aside className="hidden lg:block lg:fixed lg:top-10 lg:right-[max(0.5rem,calc((100vw-80rem)/1.7))] w-[360px]">
              <RightSidebar data={data} />
            </aside>
          </div>
        </div>
      </main>
    </GitHubActivityProvider>
  );
}
