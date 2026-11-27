import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

export function Education() {
  return (
    <Section id="education" eyebrow="06 / Education" title="Education">
      <Reveal>
        <article className="flex flex-col gap-6 rounded-2xl border border-line bg-surface/50 p-6 shadow-card backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <GraduationCap className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-xl font-semibold tracking-tight">
                {education.degree}
              </h3>
              <p className="mt-1 text-muted">{education.institution}</p>
            </div>
          </div>
          <div className="rounded-xl border border-line bg-bg/60 px-6 py-4 text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              CGPA
            </p>
            <p className="text-gradient text-3xl font-semibold">{education.cgpa}</p>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}
