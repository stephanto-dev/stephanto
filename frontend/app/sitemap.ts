import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { blogPath, getBlogPostPath, siteUrl } from "@/sanity/blog-config";
import { getPublishedBlogPosts } from "@/sanity/blog-posts";

const staticPagesLastModified = "2026-12-01";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  let posts: Awaited<ReturnType<typeof getPublishedBlogPosts>> = [];
  try {
    posts = await getPublishedBlogPosts();
  } catch (error) {
    console.error("Failed to fetch articles for sitemap", error);
  }
  const latestUpdate = posts.reduce<string | undefined>(
    (latest, post) => (!latest || post.updatedAt > latest ? post.updatedAt : latest),
    undefined,
  );
  return [
    ...["/", "/contato"].map((path) => ({
      url: new URL(path, siteUrl).href,
      lastModified: staticPagesLastModified,
    })),
    { url: new URL(blogPath, siteUrl).href, ...(latestUpdate && { lastModified: latestUpdate }) },
    ...posts.map((post) => ({
      url: new URL(getBlogPostPath(post.slug), siteUrl).href,
      lastModified: post.updatedAt,
    })),
  ];
}
