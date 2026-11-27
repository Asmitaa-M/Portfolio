import { ArrowDown, Download } from "lucide-react";
import { links, profile } from "@/data/portfolio";
import { resumeHref } from "@/lib/resume";
import { GithubIcon, LinkedinIcon } from "./icons";
import { HeroVisual } from "./HeroVisual";
import { Reveal } from "./ui/Reveal";
import { LinkButton } from "./ui/LinkButton";

export function Hero({ resumeAvailable }: { resumeAvailable: boolean }) {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-screen items-center pb-16 pt-28"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1 font-mono text-xs text-muted backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent2" aria-hidden="true" />
            {profile.role}
          </p>

          <h1
            id="hero-title"
            className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            <span className="mb-3 block text-xl font-medium text-muted sm:text-2xl">
              {profile.greeting}
            </span>
            <span className="text-gradient">{profile.headline}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {profile.intro}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <LinkButton href="#projects" variant="primary">
              View My Projects
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
            <LinkButton
              href={resumeAvailable ? resumeHref() : null}
              download
              unavailableLabel="Resume PDF not added yet"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </LinkButton>
            <LinkButton href={links.github} external>
              <GithubIcon className="h-4 w-4" />
              GitHub
            </LinkButton>
            <LinkButton
              href={links.linkedin}
              external
              unavailableLabel="LinkedIn link not added yet"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </LinkButton>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  );
}
