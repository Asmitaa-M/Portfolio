import { experience, type ExperienceKind } from "@/data/portfolio";
import { cn } from "@/lib/cn";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

const kindStyles: Record<ExperienceKind, string> = {
  Competition: "border-accent/40 bg-accent/10 text-accent",
  Hackathon: "border-accent2/40 bg-accent2/10 text-accent2",
  "Internship offer": "border-line bg-bg/60 text-fg",
};

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="04 / Experience"
      title="Experience & hackathons"
      description="Competitions, hackathons, and opportunities, described exactly as they happened."
    >
      <ol className="relative ml-3 space-y-8 border-l border-line pl-8">
        {experience.map((item, index) => (
          <li key={item.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[2.45rem] top-6 h-3 w-3 rounded-full border-2 border-accent bg-bg"
            />
            <Reveal delay={index * 0.05}>
              <article className="rounded-2xl border border-line bg-surface/50 p-5 backdrop-blur transition-colors hover:border-accent/50 sm:p-6">
                <span
                  className={cn(
                    "inline-block rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium",
                    kindStyles[item.kind],
                  )}
                >
                  {item.kind}
                </span>
                <h3 className="mt-3 text-lg font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-2 text-muted">{item.outcome}</p>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
