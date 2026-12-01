import { blogAuthor, blogDescription, blogPath, getBlogPostPath, siteUrl } from "@/sanity/blog-config";

export const personId = `${siteUrl}/#person`;
export const websiteId = `${siteUrl}/#website`;
export const blogId = `${siteUrl}${blogPath}#blog`;
export const defaultImage = { url: `${siteUrl}/opengraph-image`, width: 1200, height: 630, alt: "Vinícius Stephanto — engenheiro de software full-stack e fundador da Steffer" };
export const defaultOpenGraph = { siteName: blogAuthor, locale: "pt_BR", images: [defaultImage] };

export const person = {
  "@type": "Person", "@id": personId, name: blogAuthor, url: siteUrl,
  image: { "@type": "ImageObject", url: `${siteUrl}/vinicius-stephanto-perfil.jpg`, width: 600, height: 900 }, jobTitle: "Engenheiro de software full-stack",
  description: "Engenheiro de software full-stack e fundador da Steffer. Trabalho com React, Node.js, Django e Python.",
  worksFor: { "@type": "Organization", name: "Steffer", url: "https://www.steffer.com.br" },
  knowsAbout: ["React", "Node.js", "Django", "Python", "engenharia de software"],
  sameAs: ["https://www.linkedin.com/in/vinicius-stephanto/", "https://github.com/stephanto-dev", "https://x.com/StephantoDev", "https://dev.to/stephanto"],
};
export const website = {
  "@type": "WebSite", "@id": websiteId, url: siteUrl, name: blogAuthor,
  inLanguage: "pt-BR", publisher: { "@id": personId }, author: { "@id": personId },
};

type PostSummary = { slug: string; title: string; description: string; publishedAt: string; updatedAt: string };
type Cover = { url: string | null; alt: string | null; dimensions?: { width: number; height: number } | null } | null;
export function postImage(cover: Cover, title: string) {
  if (!cover?.url) return defaultImage;
  const url = new URL(cover.url);
  url.search = "w=1200&h=630&fit=crop&auto=format";
  return { url: url.href, width: 1200, height: 630, alt: cover.alt || title };
}
function breadcrumb(items: { name: string; url: string }[]) {
  return { "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: item.url })) };
}
const homeCrumb = { name: "Início", url: `${siteUrl}/` };
const blogCrumb = { name: "Blog", url: `${siteUrl}${blogPath}` };
export function homeStructuredData() {
  return { "@context": "https://schema.org", "@graph": [person, website] };
}
export function contactStructuredData() {
  const url = `${siteUrl}/contato`;
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "ContactPage", "@id": `${url}#contactpage`, url, name: "Contato | Stephanto", inLanguage: "pt-BR", about: { "@id": personId }, mainEntity: { "@id": personId } },
    { ...person, email: "vinicius@stephanto.com.br" },
    breadcrumb([homeCrumb, { name: "Contato", url }]),
  ] };
}
export function blogStructuredData(posts: PostSummary[]) {
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "Blog", "@id": blogId, url: blogCrumb.url, name: "Blog | Stephanto", description: blogDescription, inLanguage: "pt-BR", author: { "@id": personId }, publisher: { "@id": personId }, blogPost: posts.map((post) => { const url = `${siteUrl}${getBlogPostPath(post.slug)}`; return { "@type": "BlogPosting", "@id": `${url}#article`, headline: post.title, url, datePublished: post.publishedAt }; }) },
    breadcrumb([homeCrumb, blogCrumb]),
  ] };
}
export function postStructuredData(post: PostSummary & { cover: Cover; tags?: string[] | null; category?: string | null; author?: string | null }) {
  const url = `${siteUrl}${getBlogPostPath(post.slug)}`;
  const image = postImage(post.cover, post.title);
  const author = post.author?.trim() || blogAuthor;
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "BlogPosting", "@id": `${url}#article`, headline: post.title, description: post.description, datePublished: post.publishedAt, dateModified: post.updatedAt, author: author === blogAuthor ? { "@type": "Person", "@id": personId, name: author, url: siteUrl } : { "@type": "Person", name: author }, keywords: post.tags?.length ? post.tags : undefined, articleSection: post.category || undefined, publisher: { "@id": personId }, image: { "@type": "ImageObject", url: image.url, width: image.width, height: image.height }, url, mainEntityOfPage: { "@type": "WebPage", "@id": url }, isPartOf: { "@id": blogId }, inLanguage: "pt-BR" },
    breadcrumb([homeCrumb, blogCrumb, { name: post.title, url }]),
  ] };
}
