import { blogDescription, getBlogPostPath, siteUrl } from "@/sanity/blog-config";
import { getPublishedBlogPosts } from "@/sanity/blog-posts";

export const revalidate = 60;

function escapeXml(value: string) {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

export async function GET() {
  let posts: Awaited<ReturnType<typeof getPublishedBlogPosts>> = [];
  try {
    posts = await getPublishedBlogPosts();
  } catch (error) {
    console.error("Failed to fetch articles for RSS", error);
  }
  const dates = posts.map((post) => Date.parse(post.updatedAt)).filter(Number.isFinite);
  const lastBuildDate = dates.length ? `<lastBuildDate>${new Date(Math.max(...dates)).toUTCString()}</lastBuildDate>` : "";
  const items = posts.map((post) => {
    const url = escapeXml(new URL(getBlogPostPath(post.slug), siteUrl).href);
    return `<item><title>${escapeXml(post.title || "")}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${escapeXml(post.description || "")}</description><pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate></item>`;
  }).join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Blog | Stephanto</title><link>${siteUrl}/blog</link><description>${escapeXml(blogDescription)}</description><language>pt-BR</language>${lastBuildDate}<atom:link href="${siteUrl}/blog/rss.xml" rel="self" type="application/rss+xml"/>${items}</channel></rss>`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
