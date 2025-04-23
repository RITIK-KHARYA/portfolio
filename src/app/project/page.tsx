import Link from "next/link";

export default function Projects() {
  return (
    <div className="min-h-screen bg-black text-white p-8 max-w-3xl mx-auto">
      <nav className="flex space-x-4 mb-12 text-gray-400">
        <Link href="/" className="hover:text-white transition-colors">
          [h] home
        </Link>
        <Link href="/blog" className="hover:text-white transition-colors">
          [b] blog
        </Link>
        <Link
          href="/projects"
          className="hover:text-white transition-colors font-bold text-white"
        >
          [p] projects
        </Link>
      </nav>

      <main>
        <h1 className="text-4xl font-bold mb-8">projects</h1>

        <div className="grid gap-8">
          <div className="border border-gray-800 p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-2">create-t3-app</h2>
            <p className="text-gray-300 mb-4">
              An interactive CLI to start a full-stack, typesafe Next.js app.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com/ritik-kharya/create-t3-app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                GitHub
              </a>
              <a
                href="https://create.t3.gg"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                Website
              </a>
            </div>
          </div>

          <div className="border border-gray-800 p-6 rounded-lg">
            <h2 className="text-xl font-bold mb-2">mini-git</h2>
            <p className="text-gray-300 mb-4">
              A minimal git implementation in Rust to learn about git internals.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://github.com/ritik-kharya/mini-git"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
