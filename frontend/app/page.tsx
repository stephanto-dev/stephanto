import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Header from "@/components/header";
import Hero from "@/components/hero";
import SiteAmbientLight from "@/components/site-ambient-light";
import SiteFooter from "@/components/site-footer";
import StructuredData from "@/components/structured-data";
import { homeStructuredData } from "@/lib/structured-data";
import { blogPath, getBlogPostPath } from "@/sanity/blog-config";
import { getPublishedBlogPosts } from "@/sanity/blog-posts";

const recentPostLimit = 3;
const stefferUrl = "https://www.steffer.com.br/";
const friendsJournalPostSlug = "caderno-de-amigos-crm-pessoal";
const projects = [
  {
    name: "Caderno de Amigos",
    label: "Django e Vue",
    description: "Um quadro digital para lembrar com quem faz tempo que não converso.",
    href: getBlogPostPath(friendsJournalPostSlug),
  },
  {
    name: "Teko",
    label: "Steffer",
    description: "Plataforma para organizar escalas médicas e trocar plantões pelo WhatsApp.",
    href: "https://teko.steffer.com.br/",
  },
  {
    name: "Vysion",
    label: "Steffer",
    description: "Plataforma para acompanhar pacientes e protocolos clínicos em neuroimunologia.",
    href: "https://lp.vysion.steffer.com.br/",
  },
];

export const revalidate = 60;

export const metadata = { alternates: { canonical: "/", types: { "application/rss+xml": "/blog/rss.xml" } } };

export default async function Home() {
  const posts = await getPublishedBlogPosts().catch((error: unknown) => {
    console.error("Falha ao carregar os artigos recentes na home.", error);
    return [];
  });

  return (
    <div id="inicio" className="site-atmosphere portfolio-home">
      <SiteAmbientLight />
      <StructuredData data={homeStructuredData()} />
      <Header activePage="home" />
      <main id="conteudo" tabIndex={-1} className="site-shell grid gap-3.5 pb-3.5 focus:outline-none">
        <Hero />

        <section id="steffer" aria-labelledby="steffer-title" className="site-panel scroll-mt-4 bg-ink p-6 text-white sm:p-9 lg:p-11">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
            <div>
              <h2 id="steffer-title" className="text-[clamp(2.75rem,6vw,4.5rem)] leading-none font-semibold tracking-[-0.055em]">
                Steffer
              </h2>
              <p className="mt-3 max-w-[57ch] leading-relaxed text-ink-muted sm:text-base">
                Na empresa que cofundei, desenvolvemos sistemas web sob medida e automações. Começamos entendendo a rotina da equipe para descobrir onde o software pode ajudar.
              </p>
            </div>
            <a href={stefferUrl} className="signal-action">
              Visite o site da Steffer <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </section>

        <section id="tecnologias" aria-labelledby="technology-title" className="site-panel scroll-mt-4 p-6 sm:p-8">
          <h2 id="technology-title" className="panel-title mb-3">Tecnologias que uso</h2>
          <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-3">
            <div>
              <dt className="text-sm text-muted-foreground">Linguagens</dt>
              <dd className="mt-1 font-semibold">Python, JavaScript e TypeScript</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Frameworks e bibliotecas</dt>
              <dd className="mt-1 font-semibold">Django, Next.js, React e Vue</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Backend e dados</dt>
              <dd className="mt-1 font-semibold">Node.js, PostgreSQL e Redis</dd>
            </div>
          </dl>
        </section>

        <div className="portfolio-grid">
          <section id="projetos" aria-labelledby="projects-title" className="site-panel scroll-mt-4 p-6 sm:p-8">
            <h2 id="projects-title" className="panel-title mb-3">Projetos</h2>
            <ul>
              {projects.map(({ name, label, description, href }) => (
                <li key={href}>
                  <Link href={href} className="entry-link">
                    <div className="min-w-0">
                      <p className="mb-1 text-sm text-muted-foreground">{label}</p>
                      <h3 className="entry-title text-xl">{name}</h3>
                      <p className="mt-2 leading-relaxed text-muted-foreground">{description}</p>
                    </div>
                    <ArrowUpRight aria-hidden="true" size={17} className="shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <section id="artigos" aria-labelledby="writing-title" className="site-panel scroll-mt-4 p-6 sm:p-8">
            <h2 id="writing-title" className="panel-title mb-3">Artigos do blog</h2>
            <p className="mt-2 mb-3 leading-relaxed text-muted-foreground">Escrevo sobre engenharia de software, porque a melhor forma de aprender é ensinando. No <Link href={blogPath} className="text-link">blog</Link>, explico conceitos de arquitetura e desenvolvimento com exemplos práticos e diagramas, e conto o processo dos meus projetos, da ideia ao deploy.</p>
            {posts.length > 0 && (
              <ul>
                {posts.slice(0, recentPostLimit).map((post) => (
                  <li key={post.slug}>
                    <Link href={getBlogPostPath(post.slug)} className="entry-link">
                      <div className="min-w-0">
                        <time dateTime={post.publishedAt} className="mb-1 block text-sm text-muted-foreground">
                          {new Date(post.publishedAt).toLocaleDateString("pt-BR", { dateStyle: "medium", timeZone: "UTC" })}
                        </time>
                        <h3 className="entry-title wrap-break-word">{post.title}</h3>
                      </div>
                      <ArrowUpRight aria-hidden="true" size={17} className="shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <Link href={blogPath} className="home-articles-link text-link inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
              Todos os artigos <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
