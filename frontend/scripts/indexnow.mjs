import { readFile } from "node:fs/promises";

const { key } = JSON.parse(await readFile(new URL("../lib/indexnow-key.json", import.meta.url), "utf8"));
const host = "www.stephanto.com.br";
let urls = process.argv.slice(2);

if (urls.length === 0) {
  const sitemap = await fetch(`https://${host}/sitemap.xml`);
  if (!sitemap.ok) throw new Error(`Sitemap request failed: ${sitemap.status}`);
  const xml = await sitemap.text();
  urls = [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((match) =>
    match[1].replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'"),
  );
  if (urls.length === 0) throw new Error("No URLs found in sitemap");
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: urls }),
});
console.log(`HTTP ${response.status}`);
console.log(await response.text());
if (!response.ok) process.exitCode = 1;
