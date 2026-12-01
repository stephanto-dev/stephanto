interface ContactDetailProps {
  title: string;
  content: string;
  href?: string;
}

export default function ContactDetail({
  title,
  content,
  href,
}: ContactDetailProps) {
  const className =
    "flex w-fit min-w-0 flex-col gap-1 hover:scale-105 transition-all duration-300";
  const body = (
    <>
      <h1 className="text-sm sm:text-base font-medium text-slate-400">
        {title}
      </h1>
      <p className="text-sm sm:text-base break-words">{content}</p>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${className} cursor-pointer`}
      >
        {body}
      </a>
    );
  }

  return <div className={className}>{body}</div>;
}
