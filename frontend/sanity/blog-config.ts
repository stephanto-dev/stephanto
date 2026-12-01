export const sanityProjectId = "80hhgh02";
export const sanityDataset = "production";
export const sanityApiVersion = "2025-02-19";

export const siteUrl = "https://www.stephanto.com.br";
export const blogPath = "/blog";
export const blogStudioPath = "/studio";
export const blogAuthor = "Vinícius Stephanto";
export const blogDescription = "Artigos de Vinícius Stephanto sobre engenharia de software.";
export const blogPostType = "blogPost";
export const blogSlugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const blogPostLimits = {
  title: 120,
  slug: 96,
  description: 300,
  body: 60000,
};

export function getBlogPostPath(slug: string) {
  return `${blogPath}/${slug}`;
}
