import Image from "next/image";
import PortfolioMark from "./portfolio-mark";

export default function Hero() {
  return (
    <section aria-labelledby="home-title" className="portfolio-grid">
      <div className="hero-intro site-panel grid content-center justify-items-start gap-4 bg-intro p-6 sm:p-9 lg:p-11">
        <Image
          src="/Vinicius_Stephanto.jpg"
          alt="Retrato de Vinícius Stephanto"
          width={80}
          height={80}
          preload
          className="size-17 rounded-2xl object-cover object-[50%_26%] sm:size-19"
        />
        <h1 id="home-title" className="hero-name max-[375px]:text-4xl">
          Vinícius <span className="whitespace-nowrap text-[0.72em] text-muted-foreground">“Steph”</span>
          <br />
          Stephanto<span className="text-muted-foreground" aria-hidden="true">.</span>
        </h1>
        <p className="max-w-[35ch] text-base leading-relaxed text-muted-foreground sm:text-lg">
          Eu sou o Stephanto, ou Steph. Trabalho como engenheiro de software full-stack e sou fundador da Steffer. Construo software para empresas e escrevo sobre o que aprendo pelo caminho.
        </p>
      </div>
      <PortfolioMark />
    </section>
  );
}
