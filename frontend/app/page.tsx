import Header from "@/components/header";
import StructuredData from "@/components/structured-data";
import { homeStructuredData } from "@/lib/structured-data";

export const metadata = { alternates: { canonical: "/", types: { "application/rss+xml": "/blog/rss.xml" } } };

import Hero from "@/components/hero";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <StructuredData data={homeStructuredData()} />
      <Header />
      <div id="conteudo" tabIndex={-1} className="flex-1 focus:outline-none">
        <Hero />
      </div>
    </div>
  );
}
