import { ArrowUpRight, Clock, CloudRain, Factory, MapPinned, Mic } from "lucide-react";
import { projects, type Project, type ProjectStatus } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { GithubIcon } from "./icons";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";
import { LinkButton } from "./ui/LinkButton";

const icons = {
  factory: Factory,
  mic: Mic,
  map: MapPinned,
  cloud: CloudRain,
} as const;

const statusStyles: Record<ProjectStatus, string> = {
  Prototype: "border-accent2/40 bg-accent2/10 text-accent2",
  Ongoing: "border-accent/40 bg-accent/10 text-accent",
  Completed: "border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const Icon = icons[project.icon];

  return (
    <Reveal delay={(index % 2) * 0.08} className="h-full">
      <article className="group flex h-full flex-col rounded-2xl border border-line bg-surface/50 p-6 shadow-card backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent/50">
        <div className="flex items-start justify-between gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-fg">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span
            className={cn(
              "rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium",
              statusStyles[project.status],
            )}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mt-5 text-xl font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="text-sm text-accent">{project.subtitle}</p>
        <p className="mt-4 flex-1 leading-relaxed text-muted">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line bg-bg/60 px-2.5 py-1 font-mono text-xs"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
          {project.repoUrl ? (
            <LinkButton href={project.repoUrl} external>
              <GithubIcon className="h-4 w-4" />
              View Code
              <span className="sr-only"> for {project.title} on GitHub</span>
            </LinkButton>
          ) : (
            <span className="text-sm text-muted">Repository link not added yet</span>
          )}
          {project.liveUrl ? (
            <LinkButton href={project.liveUrl} external variant="primary">
              Live Demo
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only"> of {project.title}</span>
            </LinkButton>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-sm text-muted">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              No live demo yet
            </span>
          )}
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="03 / Projects"
      title="Featured projects"
      description="Each project below is labelled with its current status. A live demo button only appears when a working deployment exists."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">
        <span className="font-mono text-accent2">Prototype</span> means an
        early-stage build created to prove the core idea, not a production
        product.
      </p>
    </Section>
  );
}
