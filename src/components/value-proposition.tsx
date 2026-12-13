import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { valueProposition } from "@/data/cv";

const illustrations: Partial<Record<(typeof valueProposition.items)[number]["icon"], { src: string; alt: string }>> = {
  direction: {
    src: "/technology-direction.webp",
    alt: "Panel de gestión tecnológica conectado con servidores, proyectos y sistemas de producción",
  },
  continuity: {
    src: "/operational-continuity.webp",
    alt: "Servidores protegidos por un escudo, con monitoreo, gestión de usuarios y herramientas de soporte",
  },
  business: {
    src: "/business-vision.webp",
    alt: "Objetivo de negocio conectado con comunicación ejecutiva, crecimiento y soluciones de software",
  },
};

export function ValueProposition() {
  return (
    <section id="perfil" aria-labelledby="value-title" className="scroll-mt-24 pb-12 sm:pb-16">
      <Reveal>
        <h2
          id="value-title"
          className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl"
        >
          {valueProposition.title}
        </h2>
      </Reveal>
      <div className="mt-6 rounded-2xl border border-line bg-surface p-6 sm:mt-8 sm:p-9">
        <ul role="list" className="space-y-7">
          {valueProposition.items.map((item, index) => {
            const illustration = illustrations[item.icon];

            return (
              <li key={item.icon}>
                <Reveal delay={index * 60}>
                  <div className={illustration ? "grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_15rem]" : undefined}>
                    <div>
                      <h3 className="font-display text-lg font-semibold leading-snug text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-justify text-base leading-relaxed text-ink-soft">
                        {item.description}
                      </p>
                    </div>
                    {illustration && (
                      <Image
                        src={illustration.src}
                        alt={illustration.alt}
                        width={960}
                        height={640}
                        sizes="(min-width: 768px) 240px, 80vw"
                        className="h-auto w-full rounded-xl border border-line"
                      />
                    )}
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
