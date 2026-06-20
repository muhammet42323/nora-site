import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BlogPost, formatDate } from "@/lib/blog";

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col rounded-3xl bg-white/70 border border-ink/[0.06] p-6 sm:p-7 hover:border-navy/20 transition-colors h-full"
    >
      <div className="flex items-center justify-between text-xs text-ink-soft">
        <span>{formatDate(post.date)}</span>
        <span>{post.readMinutes} dk okuma</span>
      </div>
      <h3 className="mt-4 font-display text-xl text-ink leading-snug">
        {post.title}
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-ink-soft flex-1">
        {post.description}
      </p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-navy group-hover:gap-2.5 transition-all">
        Devamını oku
        <ArrowUpRight size={15} />
      </span>
    </Link>
  );
}
