import Header from "@/components/header";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div id="conteudo" tabIndex={-1} className="mx-auto w-full max-w-5xl px-6 py-12 sm:px-10 sm:py-16 focus:outline-none">
        {children}
      </div>
    </>
  );
}
