import type { MetadataRoute } from "next";
import { blogPath, getBlogPostPath, siteUrl } from "@/sanity/blog-config";
import { getPublishedBlogPosts } from "@/sanity/blog-posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedBlogPosts();
  return [
    ...["/", "/contato", blogPath].map((path) => ({ url: new URL(path, siteUrl).href })),
    ...posts.map((post) => ({
      url: new URL(getBlogPostPath(post.slug), siteUrl).href,
      lastModified: post.updatedAt,
    })),
  ];
}
