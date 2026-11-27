import { Award, ExternalLink, Loader } from "lucide-react";
import { certifications } from "@/data/portfolio";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

export function Learning() {
  return (
    <Section
      id="learning"
      eyebrow="05 / Learning"
      title="Certifications & learning"
    >
      <div className="grid gap-5 md:grid-cols-3">
        {certifications.map((cert, index) => (
          <Reveal key={cert.id} delay={index * 0.07} className="h-full">
            <article className="flex h-full flex-col rounded-2xl border border-line bg-surface/50 p-6 backdrop-blur transition-colors hover:border-accent/50">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                {cert.inProgress ? (
                  <Loader className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Award className="h-5 w-5" aria-hidden="true" />
                )}
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-tight">
                {cert.title}
              </h3>
              <p className="text-sm text-muted">{cert.issuer}</p>
              <p className="mt-3 flex-1 font-mono text-sm text-accent2">
                {cert.detail}
              </p>
              {cert.certificateUrl ? (
                <a
                  href={cert.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  View certificate
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only"> for {cert.title}</span>
                </a>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
