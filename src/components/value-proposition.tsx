import { Reveal } from "@/components/reveal";
import { valueProposition } from "@/data/cv";

function ValueIcon({
  kind,
}: {
  kind: (typeof valueProposition.items)[number]["icon"];
}) {
  const glyphs = {
    business: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="0.8" fill="currentColor" />
      </>
    ),
    direction: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z" />
      </>
    ),
    projects: (
      <>
        <rect x="5" y="4" width="14" height="17" rx="2" />
        <rect x="9" y="2" width="6" height="4" rx="1" />
        <path d="m8 12 2 2 4-4M8 17h8" />
      </>
    ),
    continuity: (
      <>
        <path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z" />
        <path d="M7 12h3l1.5-3 2 6 1.5-3h2" />
      </>
    ),
    deployments: (
      <>
        <circle cx="6" cy="5" r="2" />
        <circle cx="6" cy="19" r="2" />
        <circle cx="18" cy="5" r="2" />
        <path d="M6 7v10M18 7a6 6 0 0 1-6 6H6" />
      </>
    ),
    infrastructure: (
      <>
        <rect x="3" y="3" width="18" height="7" rx="2" />
        <rect x="3" y="14" width="18" height="7" rx="2" />
        <path d="M7 6.5h.01M7 17.5h.01M12 6.5h5M12 17.5h5M12 10v4" />
      </>
    ),
  };

  return (
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        {glyphs[kind]}
      </svg>
    </span>
  );
}

export function ValueProposition() {
  return (
    <section id="perfil" aria-labelledby="value-title" className="scroll-mt-24 pb-12 sm:pb-16">
      <Reveal>
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-9">
          <h2
            id="value-title"
            className="font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl"
          >
            {valueProposition.title}
          </h2>
          <ul role="list" className="mt-8 space-y-7 border-t border-line pt-7">
            {valueProposition.items.map((item) => (
              <li key={item.icon} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3 sm:gap-4">
                <ValueIcon kind={item.icon} />
                <div className="pt-1.5">
                  <h3 className="font-display text-lg font-semibold leading-snug text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-justify text-base leading-relaxed text-ink-soft">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
