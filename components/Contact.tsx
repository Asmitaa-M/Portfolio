import { Download, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { links } from "@/data/portfolio";
import { resumeHref } from "@/lib/resume";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";
import { cn } from "@/lib/cn";

interface ContactCardProps {
  href: string | null;
  icon: ReactNode;
  label: string;
  value: string;
  external?: boolean;
  download?: boolean;
}

function ContactCard({ href, icon, label, value, external, download }: ContactCardProps) {
  const content = (
    <>
      <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block font-medium">{label}</span>
        <span className="block truncate text-sm text-muted">{value}</span>
      </span>
    </>
  );
  const cardClass =
    "flex items-center gap-4 rounded-2xl border border-line bg-surface/50 p-5 backdrop-blur transition-all";

  if (href === null) {
    return (
      <div aria-disabled="true" className={cn(cardClass, "cursor-not-allowed border-dashed opacity-70")}>
        {content}
      </div>
    );
  }

  return (
    <a
      href={href}
      className={cn(
        cardClass,
        "hover:-translate-y-0.5 hover:border-accent/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: true } : {})}
    >
      {content}
    </a>
  );
}

export function Contact({ resumeAvailable }: { resumeAvailable: boolean }) {
  return (
    <Section
      id="contact"
      eyebrow="07 / Contact"
      title="Let's connect"
      description="I'm always happy to talk about AI, software engineering, and opportunities to learn and build."
    >
      <Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          <ContactCard
            href={links.github}
            external
            icon={<GithubIcon className="h-5 w-5" />}
            label="GitHub"
            value="github.com/AsmitaaHub"
          />
          <ContactCard
            href={links.linkedin}
            external
            icon={<LinkedinIcon className="h-5 w-5" />}
            label="LinkedIn"
            value={links.linkedin ? "View profile" : "Coming soon"}
          />
          <ContactCard
            href={links.email ? `mailto:${links.email}` : null}
            icon={<Mail className="h-5 w-5" aria-hidden="true" />}
            label="Email"
            value={links.email ?? "Coming soon"}
          />
          <ContactCard
            href={resumeAvailable ? resumeHref() : null}
            download
            icon={<Download className="h-5 w-5" aria-hidden="true" />}
            label="Resume"
            value={resumeAvailable ? "Download PDF" : "Coming soon"}
          />
        </div>
      </Reveal>
    </Section>
  );
}
