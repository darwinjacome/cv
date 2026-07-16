import { CountUp } from "@/components/count-up";
import { ExperienceRow } from "@/components/experience-row";
import { FeaturedProjects } from "@/components/featured-projects";
import { AltarisShowcase } from "@/components/altaris-showcase";
import { Hero } from "@/components/hero";
import { Profile } from "@/components/profile";
import { Reveal } from "@/components/reveal";
import { Skills } from "@/components/skills";
import {
  education,
  experience,
  personalProjects,
  profile,
  stats,
  workProjects,
} from "@/data/cv";

const navItems = [
  { href: "#perfil", label: "Perfil" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#stack", label: "Stack" },
  { href: "#formacion", label: "Formación" },
];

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
      <header className="sticky top-0 z-20 border-b border-line bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5 sm:px-10">
          <a href="#inicio" className="font-display text-sm font-bold tracking-tight text-ink">
            Darwin Jácome
          </a>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Secciones">
            {navItems.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="font-mono text-xs tracking-[0.08em] uppercase text-ink-soft transition-colors hover:text-accent"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-accent-ink transition-colors hover:bg-accent-strong"
          >
            Contacto
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 sm:px-10">
        <Hero />

        {/* Stats */}
        <Reveal>
          <section className="grid grid-cols-1 divide-y divide-line rounded-2xl border border-line bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-baseline gap-4 px-6 py-6 sm:flex-col sm:items-start sm:gap-2 sm:py-8"
              >
                <span className="font-display text-4xl font-bold tracking-tight text-accent sm:text-5xl">
                  <CountUp value={stat.value} />
                </span>
                <span className="font-mono text-[0.7rem] tracking-[0.1em] uppercase text-ink-soft">
                  {stat.label}
                </span>
              </div>
            ))}
          </section>
        </Reveal>

        {/* Perfil profesional */}
        <section id="perfil" className="scroll-mt-24 border-b border-line py-16 sm:py-24">
          <Reveal>
            <SectionHeading eyebrow="Perfil">Perfil profesional</SectionHeading>
          </Reveal>
          <Profile />
        </section>

        {/* Featured projects */}
        <section id="proyectos" className="scroll-mt-24 border-b border-line py-16 sm:py-24">
          {/* Proyectos personales */}
          <Reveal>
            <SectionHeading eyebrow="Proyectos">Personales Recientes</SectionHeading>
          </Reveal>
          <Reveal delay={80}>
            <div className="mt-10">
              <AltarisShowcase />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-4">
              <FeaturedProjects projects={personalProjects} />
            </div>
          </Reveal>

          {/* Proyectos laborales */}
          <Reveal delay={60}>
            <h2 className="mt-16 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Laborales
            </h2>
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

      <footer className="border-t border-line">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-6 py-10 font-mono text-xs tracking-[0.06em] text-ink-faint sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <div className="flex gap-6">
            <a
              href={`mailto:${profile.email}`}
              className="text-ink-soft transition-colors hover:text-accent"
            >
              {profile.email}
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-soft transition-colors hover:text-accent"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
