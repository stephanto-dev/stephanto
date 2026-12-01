import { Github, Linkedin, Mail, MapPin } from "lucide-react";

function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const contactIcons = {
  email: Mail,
  location: MapPin,
  linkedin: Linkedin,
  github: Github,
  x: XLogo,
};

interface ContactDetailProps {
  icon: keyof typeof contactIcons;
  title: string;
  content: string;
  href?: string;
}

export default function ContactDetail({ icon, title, content, href }: ContactDetailProps) {
  const Icon = contactIcons[icon];
  const isExternalLink = href?.startsWith("https://");

  return (
    <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-2.5 gap-y-1 py-3.5">
      <dt className="col-span-2 grid grid-cols-subgrid items-center text-sm font-medium text-muted-foreground">
        <Icon aria-hidden="true" className="size-4 text-accent" />
        <span>{title}</span>
      </dt>
      <dd className="col-start-2 wrap-break-word">
        {href ? (
          <a
            href={href}
            target={isExternalLink ? "_blank" : undefined}
            rel={isExternalLink ? "noopener noreferrer" : undefined}
            className="text-link"
          >
            {content}
          </a>
        ) : content}
      </dd>
    </div>
  );
}
