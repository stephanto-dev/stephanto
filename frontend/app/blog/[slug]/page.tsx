import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogMarkdown from "@/components/blog-markdown";
import StructuredData from "@/components/structured-data";
import { defaultOpenGraph, postImage, postStructuredData } from "@/lib/structured-data";
import { blogAuthor, blogPath, getBlogPostPath, siteUrl } from "@/sanity/blog-config";
import { getPublishedBlogPostBySlug, getPublishedBlogPosts } from "@/sanity/blog-posts";
import { siteLinks } from "@/site-links";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    return (await getPublishedBlogPosts()).map(({ slug }) => ({ slug }));
  } catch (error) {
    console.error("Failed to fetch article slugs", error);
    return [];
  }
}

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedBlogPostBySlug(slug);
  if (!post) notFound();

  const url = new URL(getBlogPostPath(slug), siteUrl);
  const image = postImage(post.cover, post.title);
  return {
    title: `${post.title} | Stephanto`,
    description: post.description,
    alternates: { canonical: url, types: { "application/rss+xml": "/blog/rss.xml" } },
    openGraph: {
      ...defaultOpenGraph,
      type: "article",
      images: [image],
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [post.author?.trim() || blogAuthor],
      tags: post.tags?.length ? post.tags : undefined,
      section: post.category || undefined,
    },
    twitter: { card: "summary_large_image", site: "@StephantoDev", creator: "@StephantoDev", title: post.title, description: post.description, images: [image] },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPublishedBlogPostBySlug(slug);
  if (!post) notFound();
  const author = post.author?.trim() || blogAuthor;

  const [openingBlock] = post.body.trimStart().split(/\r?\n[ \t]*\r?\n/, 1);
  const hasRepeatedDescription =
    openingBlock.replace(/\s+/g, " ").trim() === post.description.replace(/\s+/g, " ").trim();

  return (
    <div className="site-panel mx-auto w-full max-w-4xl p-6 sm:p-10 lg:p-13">
      <Link href={blogPath} className="text-link inline-flex min-h-11 items-center text-sm font-medium">
        Voltar ao blog
      </Link>
      <article className="mx-auto mt-5 max-w-[70ch] wrap-break-word sm:mt-8">
        <StructuredData data={postStructuredData(post)} />
        <header className="mb-8 border-b border-rule pb-7 sm:mb-10">
          <h1 className="display-title text-[clamp(2.25rem,6vw,4rem)]">{post.title}</h1>
          {!hasRepeatedDescription && (
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {post.description}
            </p>
          )}
          <p className="mt-6 flex flex-wrap gap-x-4 gap-y-2 border-t border-rule pt-4 text-sm text-muted-foreground">
            <span>{author}</span>
            <time dateTime={post.publishedAt} className="font-mono tabular-nums">
              {new Date(post.publishedAt).toLocaleDateString("pt-BR", { dateStyle: "long", timeZone: "UTC" })}
            </time>
          </p>
        </header>
        <BlogMarkdown body={post.body} />
        {author === blogAuthor && (
          <aside aria-label="Sobre o autor" className="mt-12 rounded-2xl bg-intro p-6">
            <div className="flex items-center gap-4">
              <Image src="/Vinicius_Stephanto.jpg" alt="" width={72} height={72} className="size-18 rounded-full object-cover object-[50%_26%]" />
              <h2 className="text-xl font-semibold">{blogAuthor}</h2>
            </div>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Engenheiro de software full-stack e fundador da <a href="https://www.steffer.com.br/" className="text-link">Steffer</a>. Trabalho com React, Node.js, Django e Python.
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <a href="https://x.com/StephantoDev" className="text-link">Siga no X</a>
              <a href={siteLinks.linkedin} className="text-link">LinkedIn</a>
              <a href={siteLinks.github} className="text-link">GitHub</a>
              <Link href={blogPath} className="text-link">Mais artigos</Link>
            </div>
          </aside>
        )}
      </article>
    </div>
  );
}
