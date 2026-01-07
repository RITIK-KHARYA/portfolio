import { Header } from "@/components/layout/Header";

export default function Blog() {
  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors p-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-[7fr_auto_3fr] gap-8">
        {/* Left Section - Empty on other pages */}
        <div className="lg:pr-8"></div>

        {/* Vertical Divider */}
        <div className="hidden lg:block">
          <div className="w-px bg-gray-300 dark:bg-gray-700 h-full transition-colors" />
        </div>

        {/* Right Section */}
        <div className="lg:pl-8">
          <div className="mb-8">
            <Header />
          </div>
          <main className="pt-4">
            <h1 className="text-4xl font-bold mb-8">blog</h1>

            <p className="text-gray-600 dark:text-gray-400">No blog posts yet. Check back soon!</p>
          </main>
        </div>
      </div>
    </div>
  );
}
