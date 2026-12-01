This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Blog

O blog lê os artigos publicados do projeto Sanity `80hhgh02`, no dataset público
`production`. O conteúdo publicado é atualizado no site em torno de um minuto
após uma alteração.

### Escrever e publicar

1. Em [Sanity Manage](https://www.sanity.io/manage), abra o projeto e adicione
   `http://localhost:3000` e a origem HTTPS do site em **API → CORS origins**,
   com credenciais habilitadas. Confira se o dataset `production` é público.
2. Com Node.js 22.12 ou mais recente, rode `npm run dev` e abra `http://localhost:3000/studio`. Use sua conta Sanity.
3. Crie um **Artigo**, gere o endereço, escreva em Markdown e confira a aba
   **Prévia**. Use **Publicar** para tornar o post visível em `/blog`.

Use o campo **Imagem de capa** para escolher a foto ou ilustração do cartão na
lista. Uma imagem horizontal na proporção 3:2 evita cortes. Artigos sem capa
mostram o símbolo do site.

A primeira linha do corpo pode ser um parágrafo ou um título de seção em `##`.
Exemplos de código vão dentro de blocos Markdown. O sitemap lista somente os
artigos publicados. O domínio usado em canonical e sitemap está em
`sanity/blog-config.ts`.

### Criar rascunhos por IA

Configure as duas variáveis abaixo no servidor (em `.env.local` no ambiente
local, e nas configurações da hospedagem em produção):

- `SANITY_WRITE_TOKEN` — token **Editor** criado em **API → Tokens** no Sanity.
- `BLOG_DRAFT_API_KEY` — segredo separado, gerado, por exemplo, com
  `openssl rand -hex 32`. Configure esse segredo na ferramenta da IA que vai
  chamar a API. Mantenha o token do Sanity exclusivamente no servidor.

A ferramenta chama `POST /api/blog/drafts` com o header
`Authorization: Bearer <BLOG_DRAFT_API_KEY>` e o JSON abaixo:

```json
{
  "title": "Título do artigo",
  "slug": "titulo-do-artigo",
  "description": "Resumo do artigo.",
  "body": "Introdução.\n\n## Primeira seção\n\nTexto e referências."
}
```

O retorno `201` confirma que o rascunho está disponível no Studio. Oriente a IA
a dizer que o texto foi salvo como rascunho somente após receber esse retorno.
A IA não deve afirmar que o artigo foi publicado. Em caso de erro, a IA deve
informar o erro retornado. Um rascunho só entra no blog após publicação no Studio.
