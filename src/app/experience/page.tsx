import { Header } from "@/components/layout/Header";

export default function Experience() {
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
            <h1 className="text-4xl font-bold mb-8">Experience</h1>
            
            <section className="mb-8">
              <h2 className="text-2xl font-bold mb-4">About Me</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Based in the city, I&apos;m a college sophomore mixing code with
                creativity. My day flows between intense coding sessions and chill
                breaks with books and anime. Being both outgoing and introspective
                helps me groove with my own rhythm - whether that&apos;s late-night coding
                or team projects. I&apos;m teaching myself full-stack development, building
                websites from scratch while keeping life balanced with friends and
                fun. That&apos;s my vibe - focused when it counts, relaxed when needed.
              </p>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

