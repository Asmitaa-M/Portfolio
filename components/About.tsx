import { BookOpen, GraduationCap, Hammer, Layers, Puzzle } from "lucide-react";
import { about, education } from "@/data/portfolio";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

const icons = {
  puzzle: Puzzle,
  hammer: Hammer,
  book: BookOpen,
  layers: Layers,
} as const;

export function About() {
  return (
    <Section id="about" eyebrow="01 / About" title="About me">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          {about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="space-y-5">
          <div className="rounded-2xl border border-line bg-surface/50 p-5 backdrop-blur">
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-medium">{education.degree}</p>
                <p className="mt-1 text-sm text-muted">{education.institution}</p>
                <p className="mt-2 font-mono text-sm text-accent2">
                  CGPA {education.cgpa}
                </p>
              </div>
            </div>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {about.highlights.map((item) => {
              const Icon = icons[item.icon];
              return (
                <li
                  key={item.title}
                  className="rounded-xl border border-line bg-surface/30 p-4 transition-colors hover:border-accent/50"
                >
                  <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                  <p className="mt-3 text-sm font-medium">{item.title}</p>
                  <p className="mt-1 text-sm text-muted">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
