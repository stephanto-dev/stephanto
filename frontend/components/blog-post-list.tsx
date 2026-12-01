import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getBlogPostPath } from "@/sanity/blog-config";
import type { BlogPostListItem } from "@/sanity/blog-posts";

export default function BlogPostList({ posts }: { posts: BlogPostListItem[] }) {
  return (
    <ul className="grid gap-3.5">
      {posts.map((post, index) => (
        <li key={post.slug}>
          <article className="site-panel">
            <Link
              href={getBlogPostPath(post.slug)}
              aria-labelledby={`post-title-${post.slug}`}
              className="group grid items-start gap-5 rounded-[inherit] p-6 sm:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)] sm:items-center sm:gap-10 sm:p-8 lg:gap-14"
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-3">
                  <time dateTime={post.publishedAt} className="text-xs tabular-nums text-muted-foreground">
                    {new Date(post.publishedAt).toLocaleDateString("pt-BR", { dateStyle: "long", timeZone: "UTC" })}
                  </time>
                  <ArrowUpRight aria-hidden="true" size={18} className="shrink-0 text-accent" />
                </div>
                <h2 id={`post-title-${post.slug}`} className="display-title mt-3 text-[clamp(1.5rem,3vw,2.25rem)] wrap-break-word group-hover:text-accent">
                  {post.title}
                </h2>
                <p className="mt-3 max-w-[62ch] wrap-break-word leading-relaxed text-muted-foreground">
                  {post.description}
                </p>
              </div>
              <div className="relative grid aspect-[3/2] w-full place-items-center overflow-hidden rounded-2xl bg-paper-shade">
                {post.cover?.url ? (
                  <Image
                    src={post.cover.url}
                    alt={post.cover.alt ?? ""}
                    fill
                    preload={index === 0}
                    fetchPriority={index === 0 ? "high" : undefined}
                    sizes="(min-width: 1280px) 405px, (min-width: 640px) 35vw, calc(100vw - 40px)"
                    className="object-contain"
                  />
                ) : (
                  <Image src="/base_icon.png" alt="" width={64} height={64} className="opacity-70" />
                )}
              </div>
            </Link>
          </article>
        </li>
      ))}
    </ul>
  );
}
