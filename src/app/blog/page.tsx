import Header from "@/components/Header";
import Link from "next/link";

export default function Blog() {
  return (
    <div className="min-h-screen bg-transparent text-white p-8 max-w-3xl mx-auto">
      <Header />

      <main>
        <h1 className="text-4xl font-bold mb-8">blog</h1>

        <p className="text-gray-300">No blog posts yet. Check back soon!</p>
      </main>
    </div>
  );
}
