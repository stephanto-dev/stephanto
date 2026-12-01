import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { siteUrl } from "@/sanity/blog-config";
import { defaultImage, defaultOpenGraph } from "@/lib/structured-data";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  openGraph: { ...defaultOpenGraph, type: "website", url: siteUrl, title: "Vinícius Stephanto, engenheiro de software e fundador da Steffer", description: "Conheça o trabalho de Vinícius Stephanto, fundador da Steffer e especialista em desenvolvimento Fullstack" },
  twitter: { title: "Vinícius Stephanto, engenheiro de software e fundador da Steffer", card: "summary_large_image", site: "@StephantoDev", creator: "@StephantoDev", images: [defaultImage] },
  alternates: { types: { "application/rss+xml": "/blog/rss.xml" } },
  title: "Vinícius Stephanto, engenheiro de software e fundador da Steffer",
  description:
    "Conheça o trabalho de Vinícius Stephanto, fundador da Steffer e especialista em desenvolvimento Fullstack",
  icons: {
    icon: "/web-app-manifest-192x192.png",
  },
  keywords: [
    "Vinícius Stephanto",
    "Steffer",
    "Fullstack",
    "Developer",
    "Portfolio",
    "Stephanto",
    "Stefanto",
    "Stelanto",
    "Vinicius Stephanto",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-Q98T7W2GL9"
          strategy="afterInteractive"
        />

        <Script id="ga4-init" strategy="afterInteractive">
          {`
        window.dataLayer = window.dataLayer || [];
        function gtag(){window.dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-Q98T7W2GL9', {
          page_path: window.location.pathname,
        });
      `}
        </Script>
      </head>

      {/* ColorZilla can add cz-shortcut-listen to the body before React hydrates. */}
      <body
        suppressHydrationWarning={process.env.NODE_ENV === "development"}
        className={`${inter.variable} min-h-screen bg-background font-sans text-foreground antialiased`}
      >
        <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-black focus:outline-2 focus:outline-offset-2">
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
