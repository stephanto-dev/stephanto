import { getBlogPostPath, siteUrl } from "@/sanity/blog-config";
import { getPublishedBlogPosts } from "@/sanity/blog-posts";

export const revalidate = 60;

function shortDescription(description: string) {
  const text = (description ?? "").replace(/\s+/g, " ").trim();
  if (text.length <= 160) return text;
  const prefix = text.slice(0, 159);
  const boundary = prefix.lastIndexOf(" ");
  return `${boundary > 0 ? prefix.slice(0, boundary) : prefix}…`;
}

export async function GET() {
  let articles: string[] = [];
  try {
    const posts = await getPublishedBlogPosts();
    articles = posts.map((post) =>
      `- [${post.title.replace(/\s+/g, " ").replace(/\]/g, "\\]")}](${new URL(getBlogPostPath(post.slug), siteUrl).href}): ${shortDescription(post.description)}`,
    );
  } catch (error) {
    console.error("Failed to fetch articles for llms.txt", error);
  }

  const body = [
    "# Vinícius Stephanto",
    "> Engenheiro de software full-stack e fundador da Steffer, trabalha com React, Node.js, Django e Python e escreve em português sobre engenharia de software.",
    "",
    "## Páginas",
    `- [Home](${siteUrl}/)`,
    `- [Blog](${siteUrl}/blog)`,
    `- [Contato](${siteUrl}/contato)`,
    "",
    "## Feeds",
    `- [RSS](${siteUrl}/blog/rss.xml)`,
    `- [Texto completo dos artigos](${siteUrl}/llms-full.txt)`,
    "",
    "## Artigos",
    ...articles,
    "",
    "## Perfis",
    "- [LinkedIn](https://www.linkedin.com/in/vinicius-stephanto/)",
    "- [GitHub](https://github.com/stephanto-dev)",
    "- [X](https://x.com/StephantoDev)",
    "- [dev.to](https://dev.to/stephanto)",
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, s-maxage=60" },
  });
}
