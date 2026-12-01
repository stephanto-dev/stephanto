import Header from "@/components/header";
import SiteAmbientLight from "@/components/site-ambient-light";
import SiteFooter from "@/components/site-footer";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-atmosphere">
      <SiteAmbientLight />
      <Header activePage="blog" />
      <main id="conteudo" tabIndex={-1} className="site-shell pb-3.5 focus:outline-none">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
