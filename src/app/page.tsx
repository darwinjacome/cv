import { ExperienceRow } from "@/components/experience-row";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { Skills } from "@/components/skills";
import { ValueProposition } from "@/components/value-proposition";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { education, experience, profile } from "@/data/cv";
import { absoluteUrl, pageMetadata, site } from "@/lib/seo";

export const metadata = pageMetadata("/", site.title, site.description);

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
  const visibleExperience = experience.filter((item) => !item.hidden);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: site.title,
    description: site.description,
    url: absoluteUrl("/"),
    inLanguage: "es-EC",
    mainEntity: {
      "@type": "Person",
      name: site.name,
      alternateName: profile.name,
      url: absoluteUrl("/"),
      jobTitle: `${profile.role} · ${profile.roleSecondary}`,
      sameAs: [profile.linkedinUrl],
      knowsAbout: ["Desarrollo de software", ".NET", "Angular", "Microsoft Azure", "Liderazgo técnico", "IA generativa"],
      alumniOf: { "@type": "CollegeOrUniversity", name: education.institution },
    },
  };

  return (
    <div className="flex flex-col flex-1 text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <SiteHeader />

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 sm:px-10">
        <Hero />

        <section id="stack" className="scroll-mt-24 pb-12 sm:pb-16">
          <Reveal>
            <SectionHeading eyebrow="Stack">Tecnologías y habilidades</SectionHeading>
          </Reveal>
          <div className="mt-6 sm:mt-8">
            <Skills />
          </div>
        </section>

        <ValueProposition />

        {/* Experience */}
        <section id="experiencia" className="scroll-mt-24 border-b border-line pb-16 sm:pb-24">
          <Reveal>
            <SectionHeading eyebrow="Trayectoria">Experiencia profesional</SectionHeading>
          </Reveal>

          <div className="mt-12">
            {visibleExperience.map((item, i) => (
              <Reveal key={`${item.company}-${item.role}-${item.period}`} delay={i * 40}>
                <ExperienceRow item={item} isLast={i === visibleExperience.length - 1} />
              </Reveal>
            ))}
          </div>
        </section>

      </main>

      <SiteFooter />
    </div>
  );
}
