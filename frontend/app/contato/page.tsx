import Header from "@/components/header";
import ContactDetail from "@/components/contact-detail";
import ContactForm from "@/components/contact-form";

export default function Contato() {
  return (
    <>
      <Header />
      <section id="conteudo" tabIndex={-1} className="flex flex-col justify-between gap-10 sm:gap-12 lg:gap-16 px-6 sm:px-10 lg:px-24 py-8 sm:py-10 lg:py-10 w-full focus:outline-none">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold animate-fade-in-up">
          Entre em contato
        </h1>

        <div className="flex flex-col lg:flex-row justify-center items-stretch gap-8 lg:gap-10">
          <div className="flex flex-col bg-[#1a1a1a] p-6 sm:p-8 lg:p-12 rounded-xl border border-[#2a2a2a] w-full lg:w-3/5 min-h-0 animate-fade-in-up-delay-100">
            <h2 className="text-2xl sm:text-3xl font-bold mb-1 sm:mb-2">
              Envie uma mensagem
            </h2>
            <ContactForm />
          </div>

          <div className="flex flex-col items-center gap-8 w-full lg:w-2/5">
            <div className="flex flex-col gap-5 sm:gap-6 bg-[#1a1a1a] p-6 sm:p-8 lg:p-12 rounded-xl border border-[#2a2a2a] w-full animate-fade-in-up-delay-200">
              <h2 className="text-2xl sm:text-3xl font-bold">
                Informações de contato
              </h2>
              <ContactDetail
                title="Email"
                content="vinicius@stephanto.com.br"
              />
              <ContactDetail
                title="Localização"
                content="São Paulo, SP, Brasil"
              />
            </div>
            <div className="flex flex-col gap-5 sm:gap-6 bg-[#1a1a1a] p-6 sm:p-8 lg:p-12 rounded-xl border border-[#2a2a2a] w-full animate-fade-in-up-delay-300">
              <h2 className="text-2xl sm:text-3xl font-bold">Redes sociais</h2>
              <ContactDetail
                title="LinkedIn"
                content="Vinicius Stephanto"
                href="https://www.linkedin.com/in/vinicius-stephanto/"
              />
              <ContactDetail
                title="GitHub"
                content="stephanto-dev"
                href="https://github.com/stephanto-dev"
              />
              <ContactDetail
                title="X"
                content="@StephantoDev"
                href="https://x.com/StephantoDev"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
