import { GitHubService } from "@/features/github";
import { GitHubContributionsResponse } from "@/shared/types";
import { VerticalDivider } from "@/components/layout/VerticalDivider";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { GitHubActivityProvider } from "@/components/layout/GitHubActivityProvider";

async function fetchData(): Promise<GitHubContributionsResponse> {
  try {
    const service = new GitHubService();
    return await service.getContributions();
  } catch (error) {
    console.error("Failed to fetch GitHub data:", error);
    return { data: { contributions: [] }, total: 0 };
  }
}

export default async function Blog() {
  const data = await fetchData();
  return (
    <GitHubActivityProvider>
      <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors">
        <div className="max-w-7xl mx-auto px-6 sm:px-6 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[7fr_auto_3fr] gap-12">
            {/* Left Section - Scrollable */}
            <div className="lg:pr-12 order-2 lg:order-1 lg:h-screen lg:overflow-y-auto max-w-full">
              <main className="pt-4">
                <h1 className="text-4xl font-bold mb-8">blog</h1>
                <p className="text-gray-600 dark:text-gray-400">No blog posts yet. Check back soon!</p>
              </main>
            </div>

            {/* Vertical Divider */}
            <div
              className="hidden lg:block order-2"
              style={{ minHeight: "100vh" }}
            >
              <VerticalDivider />
            </div>

            {/* Right Section - Fixed */}
            <RightSidebar data={data} />
          </div>
        </div>
      </div>
    </GitHubActivityProvider>
  );
}
