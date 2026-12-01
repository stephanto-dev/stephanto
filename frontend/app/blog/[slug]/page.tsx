import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogMarkdown from "@/components/blog-markdown";
import { blogAuthor, blogPath, getBlogPostPath, siteUrl } from "@/sanity/blog-config";
import { getPublishedBlogPostBySlug } from "@/sanity/blog-posts";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedBlogPostBySlug(slug);
  if (!post) notFound();

  const url = new URL(getBlogPostPath(slug), siteUrl);
  return {
    title: `${post.title} | Stephanto`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [siteUrl],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPublishedBlogPostBySlug(slug);
  if (!post) notFound();

  const articleData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: new URL(getBlogPostPath(slug), siteUrl).href,
    headline: post.title,
    description: post.description,
    author: { "@type": "Person", name: blogAuthor, url: siteUrl },
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: "pt-BR",
  };

  return (
    <div className="mx-auto max-w-[72ch]">
      <Link href={blogPath} className="rounded-sm text-sm text-slate-300 underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4">
        Voltar ao blog
      </Link>
      <article className="mt-8 wrap-break-word">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData).replace(/</g, "\\u003c") }} />
        <header className="mb-9 border-b border-neutral-800 pb-7">
          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">{post.description}</p>
          <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-400">
            <span>{blogAuthor}</span>
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString("pt-BR", { dateStyle: "long", timeZone: "UTC" })}
            </time>
          </p>
        </header>
        <BlogMarkdown body={post.body} />
      </article>
    </div>
  );
}
