import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";

export default function BlogMarkdown({ body }: { body: string }) {
  return (
    <div className="blog-markdown">
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[[rehypeHighlight, { ignoreMissing: true, detect: false }]]}
        components={{
          img({ node, src, alt, ...props }) {
            void node;
            let url: URL;
            try {
              url = new URL(typeof src === "string" ? src : "");
              if (url.hostname !== "cdn.sanity.io" || !url.pathname.startsWith("/images/")) throw new Error();
            } catch {
              // Markdown images can also point to relative or non-Sanity URLs.
              // eslint-disable-next-line @next/next/no-img-element
              return <img {...props} src={src} alt={alt ?? ""} loading="lazy" decoding="async" />;
            }

            const dimensions = url.pathname.match(/-(\d+)x(\d+)\.[^/]+$/);
            const imageUrl = (width: number) => {
              const sizedUrl = new URL(url);
              sizedUrl.searchParams.set("w", String(width));
              sizedUrl.searchParams.set("fit", "max");
              sizedUrl.searchParams.set("auto", "format");
              sizedUrl.searchParams.set("q", "80");
              return sizedUrl.toString();
            };
            // eslint-disable-next-line @next/next/no-img-element
            return <img {...props} src={imageUrl(1440)} srcSet={[640, 960, 1440].map((width) => `${imageUrl(width)} ${width}w`).join(", ")} sizes="(max-width: 80ch) 100vw, 80ch" width={dimensions ? Number(dimensions[1]) : undefined} height={dimensions ? Number(dimensions[2]) : undefined} alt={alt ?? ""} loading="lazy" decoding="async" />;
          },
        }}
        skipHtml
      >
        {body}
      </Markdown>
    </div>
  );
}
