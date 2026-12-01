import StructuredData from "@/components/structured-data";
import { blogStructuredData, defaultOpenGraph } from "@/lib/structured-data";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogDescription, blogPath, getBlogPostPath, siteUrl } from "@/sanity/blog-config";
import { getPublishedBlogPosts } from "@/sanity/blog-posts";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Blog | Stephanto",
  description: blogDescription,
  alternates: { canonical: new URL(blogPath, siteUrl), types: { "application/rss+xml": "/blog/rss.xml" } },
  openGraph: { ...defaultOpenGraph, type: "website", title: "Blog | Stephanto", description: blogDescription, url: blogPath },
  twitter: { card: "summary_large_image", site: "@StephantoDev", creator: "@StephantoDev", title: "Blog | Stephanto", description: blogDescription, images: defaultOpenGraph.images },
};

export default async function BlogPage() {
  const posts = await getPublishedBlogPosts();

  return (
    <section aria-labelledby="blog-title">
      <StructuredData data={blogStructuredData(posts)} />
      <h1 id="blog-title" className="text-5xl font-bold tracking-tight sm:text-6xl">Blog</h1>
      <p className="mt-4 text-lg text-slate-400">{blogDescription}</p>
      {posts.length === 0 ? (
        <p className="mt-12 border-t border-neutral-800 pt-6 text-slate-400">
          Ainda não há artigos publicados.
        </p>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
          {posts.map((post) => (
            <li key={post.slug} className="min-w-0">
              <Link
                href={getBlogPostPath(post.slug)}
                aria-labelledby={`post-title-${post.slug}`}
                className="group block h-full overflow-hidden rounded-2xl border border-neutral-800 bg-[#1a1a1a] transition-colors hover:border-neutral-500 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <article>
                  <div className="relative grid aspect-[3/2] place-items-center bg-neutral-950">
                    {post.cover?.url ? (
                      <Image
                        src={post.cover.url}
                        alt={post.cover.alt ?? ""}
                        fill
                        sizes="(min-width: 1024px) 456px, (min-width: 768px) calc((100vw - 112px) / 2), (min-width: 640px) calc(100vw - 80px), calc(100vw - 48px)"
                        className="object-cover"
                      />
                    ) : (
                      <Image src="/base_icon.png" alt="" width={64} height={64} className="rounded-xl opacity-70" />
                    )}
                  </div>
                  <div className="wrap-break-word p-5 sm:p-6">
                    <time dateTime={post.publishedAt} className="text-sm tabular-nums text-slate-400">
                      {new Date(post.publishedAt).toLocaleDateString("pt-BR", { dateStyle: "medium", timeZone: "UTC" })}
                    </time>
                    <h2 id={`post-title-${post.slug}`} className="mt-2 text-xl leading-tight font-semibold group-hover:underline sm:text-2xl">
                      {post.title}
                    </h2>
                    <p className="mt-3 leading-relaxed text-slate-400">{post.description}</p>
                  </div>
                </article>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
