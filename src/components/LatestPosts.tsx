import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getLatestPosts } from "@/lib/blog";
import BlogCard from "./BlogCard";

export default function LatestPosts() {
  const posts = getLatestPosts(3);

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-24">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <h2 className="font-display text-3xl sm:text-4xl text-ink">
            Blogdan
          </h2>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:gap-2.5 transition-all"
          >
            Tüm yazılar
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-5">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
