import { MapPin, Timer } from "lucide-react";
import { ContributionCalendar } from "@/features/github";
import { TechStackMarquee, ProjectSwitchTabs } from "@/features/projects";
import { Header } from "@/components/layout/Header";
import { BlogSection } from "@/features/blog";
import { GitHubService } from "@/features/github";
import { GitHubContributionsResponse } from "@/shared/types";
import { TimeDisplay } from "@/components/layout/TimeDisplay";
import { NameSection } from "@/components/layout/NameSection";
import { BulletPoints } from "@/components/layout/BulletPoints";
import { VerticalDivider } from "@/components/layout/VerticalDivider";
import { CubeContainer } from "@/components/layout/CubeContainer";
import Footer from "@/components/footer";

async function fetchData(): Promise<GitHubContributionsResponse> {
  try {
    const service = new GitHubService();
    return await service.getContributions();
  } catch (error) {
    console.error("Failed to fetch GitHub data:", error);
    return { data: { contributions: [] }, total: 0 };
  }
}

export default async function Home() {
  const data = await fetchData();
  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors">
      <div className="max-w-7xl mx-auto px-6 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[7fr_auto_3fr] gap-12">
          {/* Left Section */}
          <div className="lg:pr-12 order-2 lg:order-1 overflow-hidden max-w-full">
            <NameSection />
            <BulletPoints />

            <div className="mb-10">
              <div className="items-center space-x-1 text-gray-600 dark:text-gray-400 mb-3 flex text-sm">
                <MapPin size={16} />
                <span>delhi, india</span>
              </div>
              <div className="items-center space-x-1 text-gray-600 dark:text-gray-400 mb-10 inline-flex text-sm">
                <Timer size={16} />
                <span>
                  <TimeDisplay />
                </span>
              </div>
            </div>

            <p className="text-gray-600 dark:text-gray-400 mb-16 leading-relaxed text-sm sm:text-base max-w-full">
              I&apos;m a 19 y/o cs undergrad student. i love building things and
              solving problems. i enjoy building cool websites, theoretical
              computer science and i live on the terminal. if i&apos;m not
              coding, i&apos;m probably doing monkeytype, watching movies or
              stalking over some designers 🤠.
            </p>

            <section className="mb-14 max-w-full overflow-hidden">
              <ContributionCalendar data={data.data} total={data.total} />
            </section>

            <section className="mb-14 max-w-full overflow-hidden">
              <TechStackMarquee />
            </section>

            <section className="mb-14 max-w-full overflow-hidden">
              <ProjectSwitchTabs />
            </section>

            <section className="mb-14 max-w-full overflow-hidden">
              <h2 className="text-xl sm:text-2xl font-bold flex gap-x-2 mb-4 text-black dark:text-white">
                <span className="text-gray-400 dark:text-gray-500">*</span>
                Blogs
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-4">
                I blogs about things that interest me more like learning new
                things, experencies, travelling, thoughts on designs and
                optimisations, and more.
              </p>
              <div>
                <BlogSection />
              </div>
            </section>
          </div>

          {/* Vertical Divider */}
          <div
            className="hidden lg:block order-2"
            style={{ minHeight: "100vh" }}
          >
            <VerticalDivider />
          </div>

          {/* Right Section */}
          <div className=" order-1 lg:order-3">
            <div className="mb-10">
              <Header />
            </div>
            {/* Horizontal Divider separating navigation from cube */}
            <div className="w-full h-px bg-gray-300 dark:bg-gray-700 mb-10 transition-colors"></div>
            <div>
              <CubeContainer />
            </div>
            <span className="mt-10 w-full flex justify-center">
              <Footer />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
