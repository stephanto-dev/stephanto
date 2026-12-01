import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/header";

export const metadata: Metadata = { title: "Página não encontrada | Stephanto", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Header />
      <section id="conteudo" tabIndex={-1} className="px-6 py-12 sm:px-10 sm:py-16 lg:px-24 focus:outline-none">
        <h1 className="text-4xl font-bold sm:text-5xl">Página não encontrada</h1>
        <p className="mt-4 text-lg text-slate-400">A página que você procura não existe ou foi movida.</p>
        <div className="mt-8 flex gap-6 text-slate-300">
          <Link href="/" className="underline underline-offset-4 hover:text-white">Início</Link>
          <Link href="/blog" className="underline underline-offset-4 hover:text-white">Blog</Link>
        </div>
      </section>
    </>
  );
}
