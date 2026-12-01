import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { siteLinks } from "@/site-links";

export default function SiteFooter() {
  return (
    <footer className="site-shell pb-6 sm:pb-8">
      <div className="flex flex-wrap items-center justify-between gap-x-5 rounded-2xl bg-ink px-5 py-2 text-sm text-white sm:px-7">
        <Link href="/contato" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline underline-offset-4">
          Entre em contato <ArrowUpRight aria-hidden="true" size={15} />
        </Link>
        <div className="flex gap-4">
          <a href={siteLinks.github} className="inline-flex min-h-11 items-center hover:underline underline-offset-4">GitHub</a>
          <a href={siteLinks.linkedin} className="inline-flex min-h-11 items-center hover:underline underline-offset-4">LinkedIn</a>
          <a href={siteLinks.x} className="inline-flex min-h-11 items-center hover:underline underline-offset-4" aria-label="X (antigo Twitter): @StephantoDev">X</a>
        </div>
      </div>
    </footer>
  );
}
