import StructuredData from "@/components/structured-data";
import { contactStructuredData } from "@/lib/structured-data";
import ContactDetail from "@/components/contact-detail";
import ContactForm from "@/components/contact-form";
import Header from "@/components/header";
import SiteAmbientLight from "@/components/site-ambient-light";
import { siteLinks } from "@/site-links";

const contactEmail = "vinicius@stephanto.com.br";

export default function Contato() {
  return (
    <div className="site-atmosphere">
      <SiteAmbientLight />
      <StructuredData data={contactStructuredData()} />
      <Header activePage="contact" />
      <main id="conteudo" tabIndex={-1} className="site-shell pb-6 focus:outline-none sm:pb-8">
        <header className="site-panel bg-intro p-6 sm:p-9 lg:p-11">
          <h1 className="page-title">Contato</h1>
        </header>

        <div className="mt-3.5 grid gap-3.5 md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          <section aria-labelledby="message-title" className="site-panel p-6 sm:p-9">
            <h2 id="message-title" className="display-title mb-6 text-3xl sm:text-4xl">Envie uma mensagem</h2>
            <ContactForm />
          </section>

          <section aria-labelledby="details-title" className="site-panel p-6 sm:p-9">
            <h2 id="details-title" className="display-title text-3xl sm:text-4xl">Onde me encontrar</h2>
            <dl className="mt-4 divide-y divide-rule">
              <ContactDetail icon="email" title="E-mail" content={contactEmail} href={`mailto:${contactEmail}`} />
              <ContactDetail icon="location" title="Localização" content="São Paulo, SP, Brasil" />
              <ContactDetail
                icon="linkedin"
                title="LinkedIn"
                content="Vinícius Stephanto"
                href={siteLinks.linkedin}
              />
              <ContactDetail icon="github" title="GitHub" content="stephanto-dev" href={siteLinks.github} />
              <ContactDetail icon="x" title="X" content="@StephantoDev" href="https://x.com/StephantoDev" />
            </dl>
          </section>
        </div>
      </main>
    </div>
  );
}
