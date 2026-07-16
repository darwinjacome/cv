import { Reveal } from "@/components/reveal";
import { focusAreas, profile, type FocusIconKind } from "@/data/cv";

const ACCENT_TERMS = ["12 años", ".NET y Angular", "IA generativa", "C-Level"];

function Highlighted({ text }: { text: string }) {
  const escaped = ACCENT_TERMS.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`, "g"));
  return (
    <>
      {parts.map((part, i) =>
        ACCENT_TERMS.includes(part) ? (
          <span key={i} className="font-semibold text-accent">
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

function FocusIcon({ kind }: { kind: FocusIconKind }) {
  const glyph = {
    leadership: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <circle cx="12" cy="5" r="2.4" />
        <circle cx="5" cy="19" r="2.4" />
        <circle cx="19" cy="19" r="2.4" />
        <path d="M12 7.4 6.6 16.8M12 7.4l5.4 9.4" />
      </svg>
    ),
    systems: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <ellipse cx="12" cy="6" rx="7" ry="2.5" />
        <path d="M5 6v12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6" />
        <path d="M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
      </svg>
    ),
    ai: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 3l1.7 4.6L18.3 9.3 13.7 11 12 15.6 10.3 11 5.7 9.3 10.3 7.6z" />
        <path d="M18.4 15l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z" />
      </svg>
    ),
    business: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="12" cy="12" r="0.8" fill="currentColor" />
      </svg>
    ),
  }[kind];

  return (
    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
      {glyph}
    </span>
  );
}

export function Profile() {
  const splitAt = profile.summary.indexOf(". ");
  const lead = splitAt >= 0 ? profile.summary.slice(0, splitAt + 1) : profile.summary;
  const detail = splitAt >= 0 ? profile.summary.slice(splitAt + 2) : "";

  return (
    <>
      <Reveal delay={80}>
        <div className="mt-8 border-l-2 border-accent pl-6">
          <p className="text-justify font-display text-2xl leading-snug text-ink sm:text-[1.65rem]">
            <Highlighted text={lead} />
          </p>
          {detail && (
            <p className="mt-5 text-justify text-lg leading-relaxed text-ink-soft">
              <Highlighted text={detail} />
            </p>
          )}
        </div>
      </Reveal>

      <Reveal delay={140}>
        <p className="mt-14 font-mono text-xs uppercase tracking-[0.16em] text-ink-faint">
          Áreas de enfoque
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {focusAreas.map((area) => (
            <div
              key={area.title}
              className="rounded-xl border border-line bg-surface p-5 transition-colors hover:border-accent"
            >
              <FocusIcon kind={area.icon} />
              <h3 className="mt-4 font-display text-base font-semibold text-ink">
                {area.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                {area.desc}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </>
  );
}
