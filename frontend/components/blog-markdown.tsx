import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function BlogMarkdown({ body }: { body: string }) {
  return (
    <div className="blog-markdown">
      <Markdown remarkPlugins={[remarkGfm]} skipHtml>
        {body}
      </Markdown>
    </div>
  );
}
