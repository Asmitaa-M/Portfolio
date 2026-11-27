import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Learning } from "@/components/Learning";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { isResumeAvailable } from "@/lib/resume";

export default function HomePage() {
  const resumeAvailable = isResumeAvailable();

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-md bg-accent px-4 py-2 text-accent-fg focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="site-backdrop absolute inset-0" />
        <div className="site-grid absolute inset-0" />
      </div>

      <Navbar />
      <main id="main">
        <Hero resumeAvailable={resumeAvailable} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Learning />
        <Education />
        <Contact resumeAvailable={resumeAvailable} />
      </main>
      <Footer />
    </>
  );
}
