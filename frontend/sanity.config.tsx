"use client";

import { defineConfig, defineField, defineType } from "sanity";
import { structureTool, type UserViewComponent } from "sanity/structure";
import BlogMarkdown from "@/components/blog-markdown";
import {
  blogAuthor,
  blogPostLimits,
  blogPostType,
  blogSlugPattern,
  blogStudioPath,
  sanityDataset,
  sanityProjectId,
} from "@/sanity/blog-config";

const blogPost = defineType({
  name: blogPostType,
  title: "Artigo",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Título",
      type: "string",
      validation: (rule) => rule.required().max(blogPostLimits.title),
    }),
    defineField({
      name: "slug",
      title: "Endereço do artigo",
      type: "slug",
      description: "Use letras minúsculas, números e hífens. Mantenha o endereço após publicar.",
      options: { source: "title", maxLength: blogPostLimits.slug },
      validation: (rule) => rule.required().custom((slug) =>
        slug?.current && (!blogSlugPattern.test(slug.current) || slug.current.length > blogPostLimits.slug)
          ? `Use até ${blogPostLimits.slug} caracteres com letras minúsculas, números e hífens.`
          : true,
      ),
    }),
    defineField({
      name: "description",
      title: "Resumo",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(blogPostLimits.description),
    }),
    defineField({
      name: "cover",
      title: "Imagem de capa",
      type: "image",
      description: "Aparece na lista do blog. Use uma imagem horizontal, de preferência na proporção 3:2.",
      fields: [
        defineField({
          name: "alt",
          title: "Texto alternativo",
          type: "string",
          description: "Descreva o que a imagem acrescenta ao artigo. Deixe vazio se ela for decorativa.",
        }),
      ],
    }),
    defineField({ name: "tags", title: "Tags", type: "array", of: [{ type: "string" }], options: { layout: "tags" } }),
    defineField({ name: "category", title: "Categoria", type: "string" }),
    defineField({ name: "author", title: "Autor", type: "string", initialValue: blogAuthor }),
    defineField({
      name: "publishedAt",
      title: "Data de publicação",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "body",
      title: "Texto em Markdown",
      type: "text",
      rows: 20,
      description: "Comece as seções com ##. A página já mostra o título do artigo.",
      validation: (rule) => rule.required().max(blogPostLimits.body),
    }),
  ],
});

const BlogPostPreview: UserViewComponent = ({ document }) => {
  const { title, description, body } = document.displayed;
  return (
    <article className="mx-auto max-w-3xl p-6 wrap-break-word">
      {typeof title === "string" && <h1 className="text-3xl font-bold">{title}</h1>}
      {typeof description === "string" && <p className="mt-3 mb-8">{description}</p>}
      {typeof body === "string" && <BlogMarkdown body={body} />}
    </article>
  );
};

export default defineConfig({
  name: "stephanto-blog",
  title: "Stephanto Blog",
  basePath: blogStudioPath,
  projectId: sanityProjectId,
  dataset: sanityDataset,
  schema: { types: [blogPost] },
  plugins: [
    structureTool({
      defaultDocumentNode: (builder, { schemaType }) =>
        schemaType === blogPostType
          ? builder.document().views([
              builder.view.form().title("Editar"),
              builder.view.component(BlogPostPreview).title("Prévia"),
            ])
          : undefined,
    }),
  ],
});
