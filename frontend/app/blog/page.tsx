import type { Metadata } from "next";
import BlogPostList from "@/components/blog-post-list";
import StructuredData from "@/components/structured-data";
import { blogStructuredData, defaultOpenGraph } from "@/lib/structured-data";
import { blogDescription, blogPath, siteUrl } from "@/sanity/blog-config";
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
      <header className="site-panel mb-3.5 bg-intro p-6 sm:p-9 lg:p-11">
        <h1 id="blog-title" className="page-title">Blog</h1>
      </header>
      {posts.length === 0 ? (
        <p className="site-panel p-6 text-muted-foreground">
          Ainda não há artigos publicados.
        </p>
      ) : (
        <BlogPostList posts={posts} />
      )}
    </section>
  );
}
