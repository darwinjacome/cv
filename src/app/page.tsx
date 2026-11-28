import { ExperienceRow } from "@/components/experience-row";
import { FeaturedProjects } from "@/components/featured-projects";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { Skills } from "@/components/skills";
import { ValueProposition } from "@/components/value-proposition";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import {
  education,
  experience,
  workProjects,
} from "@/data/cv";

function SectionHeading({
  eyebrow,
  children,
}: {
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <p className="flex items-center gap-2.5 font-mono text-xs tracking-[0.16em] uppercase text-accent">
        <span className="h-2.5 w-2.5 rounded-[3px] bg-accent" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {children}
      </h2>
    </div>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col flex-1 text-ink">
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 sm:px-10">
        <Hero />
        <ValueProposition />

        {/* Featured projects */}
        <section id="proyectos" className="scroll-mt-24 border-b border-line py-16 sm:py-24">
          <Reveal>
            <SectionHeading eyebrow="Proyectos">Proyectos laborales</SectionHeading>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-8">
              <FeaturedProjects projects={workProjects} />
            </div>
          </Reveal>
        </section>

        {/* Experience */}
        <section id="experiencia" className="scroll-mt-24 border-b border-line py-16 sm:py-24">
          <Reveal>
            <SectionHeading eyebrow="Trayectoria">Experiencia profesional</SectionHeading>
          </Reveal>

          <div className="mt-12">
            {experience.map((item, i) => (
              <Reveal key={item.company + item.period} delay={i * 40}>
                <ExperienceRow item={item} isLast={i === experience.length - 1} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="stack" className="scroll-mt-24 border-b border-line py-16 sm:py-24">
          <Reveal>
            <SectionHeading eyebrow="Stack">Tecnologías y habilidades</SectionHeading>
          </Reveal>

          <div className="mt-10">
            <Skills />
          </div>
        </section>

        {/* Education */}
        <section id="formacion" className="scroll-mt-24 py-16 sm:py-24">
          <Reveal>
            <SectionHeading eyebrow="Formación">Educación</SectionHeading>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-8 flex flex-col gap-6 rounded-2xl border border-line bg-surface p-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-2xl font-semibold text-ink sm:text-[1.7rem]">
                  {education.degree}
                </h3>
                <p className="mt-2 text-ink-soft">{education.institution}</p>
              </div>
              <div className="shrink-0 font-mono text-xs tracking-[0.08em] text-ink-faint sm:text-right">
                <p>{education.period}</p>
                <p className="mt-1">{education.location}</p>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
