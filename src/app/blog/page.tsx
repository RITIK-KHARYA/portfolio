import Link from "next/link";

export default function Blog() {
  return (
    <div className="min-h-screen bg-black text-white p-8 max-w-3xl mx-auto">
      <nav className="flex space-x-4 mb-12 text-gray-400">
        <Link href="/" className="hover:text-white transition-colors">
          [h] home
        </Link>
        <Link
          href="/blog"
          className="hover:text-white transition-colors font-bold text-white"
        >
          [b] blog
        </Link>
        <Link href="/projects" className="hover:text-white transition-colors">
          [p] projects
        </Link>
      </nav>

      <main>
        <h1 className="text-4xl font-bold mb-8">blog</h1>

        <p className="text-gray-300">No blog posts yet. Check back soon!</p>
      </main>
    </div>
  );
}
