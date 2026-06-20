import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import BlogCard from "@/components/BlogCard";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Kendini anlamak, duygularını fark etmek ve içini hafifletmek üzerine yazılar.",
  alternates: {
    canonical: `${siteConfig.url}/blog`,
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl sm:text-5xl text-ink">Blog</h1>
          <p className="mt-4 text-base sm:text-lg text-ink-soft leading-relaxed">
            Kendini anlamak, duygularını fark etmek ve içini hafifletmek
            üzerine kısa yazılar.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
