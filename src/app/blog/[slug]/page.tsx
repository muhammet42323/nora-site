import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getAllPosts, getPostBySlug, formatDate } from "@/lib/blog";
import { siteConfig } from "@/lib/site-config";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return { title: "Yazı bulunamadı" };
  }

  const url = `${siteConfig.url}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <article className="bg-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-2xl px-5 sm:px-8 py-14 sm:py-20">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:gap-2.5 transition-all"
        >
          <ArrowLeft size={15} />
          Tüm yazılar
        </Link>

        <div className="mt-8 flex items-center gap-3 text-xs text-ink-soft">
          <span>{formatDate(post.date)}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readMinutes} dk okuma</span>
        </div>

        <h1 className="mt-4 font-display text-3xl sm:text-4xl text-ink leading-tight">
          {post.title}
        </h1>

        <div className="mt-10 space-y-7">
          {post.content.map((block, i) => (
            <div key={i}>
              {block.heading && (
                <h2 className="font-display text-xl sm:text-2xl text-ink mb-3">
                  {block.heading}
                </h2>
              )}
              {block.paragraphs.map((p, j) => (
                <p
                  key={j}
                  className="text-[16px] sm:text-[17px] leading-relaxed text-ink-soft mb-4"
                >
                  {p}
                </p>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-sand/40 px-5 sm:px-6 py-5">
          <p className="text-sm leading-relaxed text-ink-soft">
            Nora terapi, tanı veya tedavi hizmeti sunmaz. Profesyonel destek
            yerine geçmez. Acil durumlarda 112&apos;yi arayın.
          </p>
        </div>
      </div>
    </article>
  );
}
