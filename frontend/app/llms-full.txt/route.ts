import { getBlogPostPath, siteUrl } from "@/sanity/blog-config";
import { getPublishedBlogPostBySlug, getPublishedBlogPosts } from "@/sanity/blog-posts";

export const revalidate = 60;

export async function GET() {
  const header = "# Vinícius Stephanto\n> Engenheiro de software full-stack e fundador da Steffer, trabalha com React, Node.js, Django e Python e escreve em português sobre engenharia de software.\n";
  let articles = "";
  try {
    const posts = await getPublishedBlogPosts();
    const fullPosts = await Promise.all(posts.map((post) => getPublishedBlogPostBySlug(post.slug)));
    articles = fullPosts.filter((post) => post !== null).map((post) =>
      `## ${post.title}\nURL: ${new URL(getBlogPostPath(post.slug), siteUrl).href}\nPublicado em: ${post.publishedAt.slice(0, 10)}\n\n${post.description}\n\n${post.body}\n\n---\n`,
    ).join("\n");
  } catch (error) {
    console.error("Failed to fetch articles for llms-full.txt", error);
  }

  return new Response(`${header}\n${articles}`, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, s-maxage=60" },
  });
}
