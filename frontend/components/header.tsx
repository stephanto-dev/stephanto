import Image from "next/image";
import Link from "next/link";
import { blogPath } from "@/sanity/blog-config";

interface HeaderProps {
  activePage?: "home" | "blog" | "contact";
}

export default function Header({ activePage }: HeaderProps) {
  return (
    <header className="site-shell">
      <div className="flex min-h-17 flex-wrap items-center justify-between gap-x-5 gap-y-1 py-2 sm:min-h-23">
        <Link href="/" className="inline-flex min-h-11 items-center gap-3 text-sm font-semibold tracking-tight">
          <Image
            src="/base_icon.png"
            alt=""
            width={40}
            height={40}
            preload
            className="size-10 shrink-0 rounded-[0.625rem] ring-1 ring-rule"
          />
          stephanto
        </Link>
        <nav aria-label="Navegação principal" className="flex flex-wrap gap-x-3 text-sm sm:gap-x-6">
          <Link href="/" className="nav-link" aria-current={activePage === "home" ? "page" : undefined}>Home</Link>
          <Link href={blogPath} className="nav-link" aria-current={activePage === "blog" ? "page" : undefined}>Blog</Link>
          <Link href="/contato" className="nav-link" aria-current={activePage === "contact" ? "page" : undefined}>Contato</Link>
        </nav>
      </div>
    </header>
  );
}
