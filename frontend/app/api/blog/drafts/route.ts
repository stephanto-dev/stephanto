import { createHash, timingSafeEqual } from "node:crypto";
import { createClient } from "next-sanity";
import {
  blogPostLimits,
  blogPostType,
  blogSlugPattern,
  sanityApiVersion,
  sanityDataset,
  sanityProjectId,
} from "@/sanity/blog-config";

interface BlogDraftInput {
  title: string;
  slug: string;
  description: string;
  body: string;
}

function isAuthorizedForBlogDrafts(authorization: string | null, secret: string) {
  const supplied = createHash("sha256").update(authorization ?? "").digest();
  const expected = createHash("sha256").update(`Bearer ${secret}`).digest();
  return timingSafeEqual(supplied, expected);
}

function isBlogDraftInput(input: unknown): input is BlogDraftInput {
  if (typeof input !== "object" || input === null) return false;

  const draft = input as Record<string, unknown>;
  return (
    Object.entries(blogPostLimits).every(([field, maxLength]) => {
      const value = draft[field];
      return typeof value === "string" && value.trim().length > 0 && value.length <= maxLength;
    }) &&
    typeof draft.slug === "string" &&
    blogSlugPattern.test(draft.slug)
  );
}

export async function POST(request: Request) {
  const secret = process.env.BLOG_DRAFT_API_KEY;
  const token = process.env.SANITY_WRITE_TOKEN;
  if (!secret || !token) {
    return Response.json({ error: "Integração desativada. Configure as credenciais no servidor." }, { status: 503 });
  }

  if (!isAuthorizedForBlogDrafts(request.headers.get("authorization"), secret)) {
    return Response.json({ error: "Acesso negado. Confira a chave de rascunhos." }, { status: 401 });
  }

  const input: unknown = await request.json().catch(() => null);
  if (!isBlogDraftInput(input)) {
    return Response.json(
      { error: "Rascunho inválido. Envie title, slug, description e body preenchidos. Use letras minúsculas, números e hífens no slug." },
      { status: 400 },
    );
  }

  const { title, slug, description, body } = input;
  const client = createClient({
    projectId: sanityProjectId,
    dataset: sanityDataset,
    apiVersion: sanityApiVersion,
    perspective: "raw",
    useCdn: false,
    token,
  });

  const duplicateResponse = () => Response.json(
    { error: "Já existe um artigo ou rascunho com esse endereço. Escolha outro slug ou edite no Studio." },
    { status: 409 },
  );

  try {
    const exists = await client.fetch<boolean>(
      'count(*[_type == $type && slug.current == $slug]) > 0',
      { type: blogPostType, slug },
      { cache: "no-store" },
    );
    if (exists) return duplicateResponse();

    const publishedId = `blog-post-${slug}`;
    // O Sanity mantém documentos com o prefixo drafts. fora da API pública.
    const draftId = `drafts.${publishedId}`;
    await client.action({
      actionType: "sanity.action.document.create",
      publishedId,
      ifExists: "fail",
      attributes: {
        _id: draftId,
        _type: blogPostType,
        title: title.trim(),
        slug: { _type: "slug", current: slug },
        description: description.trim(),
        body: body.trim(),
        publishedAt: new Date().toISOString(),
      },
    });

    return Response.json({ id: draftId, status: "draft" }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && "statusCode" in error && error.statusCode === 409) {
      return duplicateResponse();
    }

    return Response.json(
      { error: "O Sanity não confirmou a criação. Confira o Studio antes de tentar novamente." },
      { status: 502 },
    );
  }
}
