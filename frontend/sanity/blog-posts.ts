import { cache } from "react";
import { connection } from "next/server";
import { createClient } from "next-sanity";
import { blogPostType, sanityApiVersion, sanityDataset, sanityProjectId } from "./blog-config";

interface BlogPostSummary {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
}

interface BlogPost extends BlogPostSummary {
  body: string;
  tags?: string[] | null;
  category?: string | null;
  author?: string | null;
  cover: { url: string | null; alt: string | null; dimensions: { width: number; height: number } | null } | null;
}

interface BlogPostListItem extends BlogPostSummary {
  cover: { url: string | null; alt: string | null } | null;
}

const refreshAfterSeconds = 60;
const publishedPostFilter = '*[_type == $type && defined(slug.current) && defined(publishedAt)]';
const summaryFields = '"slug": slug.current, title, description, publishedAt, "updatedAt": _updatedAt';
const queryOptions = { next: { revalidate: refreshAfterSeconds } };

const publishedClient = createClient({
  projectId: sanityProjectId,
  dataset: sanityDataset,
  apiVersion: sanityApiVersion,
  perspective: "published",
  useCdn: false,
});

/** Reads the public article index from Sanity Content Lake, the blog's content store. */
export async function getPublishedBlogPosts() {
  await connection();
  return publishedClient.fetch<BlogPostListItem[]>(
    `${publishedPostFilter} | order(publishedAt desc) { ${summaryFields}, cover { "url": asset->url, alt } }`,
    { type: blogPostType },
    queryOptions,
  );
}

/** Shares the published article query between the page and its metadata. */
export const getPublishedBlogPostBySlug = cache(async (slug: string) => {
  return publishedClient.fetch<BlogPost | null>(
    `${publishedPostFilter}[slug.current == $slug][0] { ${summaryFields}, body, tags, category, author, cover { "url": asset->url, alt, "dimensions": asset->metadata.dimensions { width, height } } }`,
    { type: blogPostType, slug },
    queryOptions,
  );
});
