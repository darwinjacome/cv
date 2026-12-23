import type { ComponentType } from "react";
import { Reveal } from "@/components/reveal";
import { OperationalContinuity } from "@/components/operational-continuity";
import { DeploymentIllustration } from "@/components/deployment-illustration";
import { BusinessVisionIllustration } from "@/components/business-vision-illustration";
import { ProjectLeadershipIllustration } from "@/components/project-leadership-illustration";
import { valueProposition } from "@/data/cv";

const illustrations: Partial<Record<(typeof valueProposition.items)[number]["icon"], ComponentType>> = {
  projects: ProjectLeadershipIllustration,
  continuity: OperationalContinuity,
  deployments: DeploymentIllustration,
  business: BusinessVisionIllustration,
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
            const Illustration = illustrations[item.icon];

            return (
              <li key={item.icon}>
                <Reveal delay={index * 60}>
                  <div className={Illustration ? "grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_15rem]" : undefined}>
                    <div>
                      <h3 className="font-display text-lg font-semibold leading-snug text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-justify text-base leading-relaxed text-ink-soft">
                        {item.description}
                      </p>
                    </div>
                    {Illustration && <Illustration />}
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
