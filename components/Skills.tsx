import { Brain, Code, Server, Wrench } from "lucide-react";
import { skillCategories } from "@/data/portfolio";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

const icons = {
  code: Code,
  brain: Brain,
  server: Server,
  wrench: Wrench,
} as const;

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="02 / Skills"
      title="Technical skills"
      description="Technologies I use in my projects and coursework, grouped by area."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {skillCategories.map((category, index) => {
          const Icon = icons[category.icon];
          return (
            <Reveal key={category.title} delay={index * 0.07}>
              <article className="h-full rounded-2xl border border-line bg-surface/50 p-6 shadow-card backdrop-blur transition-colors hover:border-accent/50">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold">{category.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-line bg-bg/60 px-3 py-1.5 font-mono text-xs text-fg"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
