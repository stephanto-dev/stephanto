import { Metadata } from "next";
import { defaultOpenGraph } from "@/lib/structured-data";

export const metadata: Metadata = {
  alternates: { canonical: "/contato", types: { "application/rss+xml": "/blog/rss.xml" } },
  openGraph: { ...defaultOpenGraph, type: "website", url: "/contato", title: "Contato | Stephanto", description: "Entre em contato com o Stephanto" },
  title: "Contato | Stephanto",
  description: "Entre em contato com o Stephanto",
};

export default function ContatoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen">{children}</div>;
}
