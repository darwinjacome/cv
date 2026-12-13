"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { ExperienceIconKind, ExperienceItem } from "@/data/cv";

function ExperienceIcon({ kind }: { kind: ExperienceIconKind }) {
  const glyphs = {
    production: (
      <>
        <path d="M3 21V10l6 3V7l6 3V3h6v18H3Z" />
        <path d="M7 17h1m4 0h1m4 0h1" />
      </>
    ),
    balances: (
      <>
        <path d="M12 3v18m-5 0h10M4 7h16M6 7l-3 7h6L6 7Zm12 0-3 7h6l-3-7Z" />
        <path d="M3 14a3 3 0 0 0 6 0m6 0a3 3 0 0 0 6 0" />
      </>
    ),
    personnel: (
      <>
        <circle cx="9" cy="7" r="3" />
        <path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6m2 5a5 5 0 0 1 3 4v2" />
      </>
    ),
    shipping: (
      <>
        <path d="M5 13V6h14v7M9 6V3h6v3M12 10l9 4-3 6H6l-3-6 9-4Zm0 0v7M2 22c2 0 3-1 5-1s3 1 5 1 3-1 5-1 3 1 5 1" />
      </>
    ),
    security: (
      <>
        <path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z" />
        <path d="m8 12 3 3 5-6" />
      </>
    ),
    installation: (
      <>
        <rect x="3" y="3" width="18" height="14" rx="2" />
        <path d="M8 21h8m-4-4v4m0-15v7m-3-3 3 3 3-3" />
      </>
    ),
    integration: (
      <>
        <rect x="2" y="7" width="5" height="10" rx="1" />
        <rect x="17" y="7" width="5" height="10" rx="1" />
        <path d="M7 10h10m-3-3 3 3-3 3m3 1H7m3-3-3 3 3 3" />
      </>
    ),
    training: (
      <>
        <path d="m2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6m4-2v8" />
      </>
    ),
    development: (
      <>
        <path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />
      </>
    ),
    optimization: (
      <>
        <path d="M4 19a9 9 0 1 1 16 0M12 13l5-5M5 12H3m9-7V3m7 9h2" />
        <circle cx="12" cy="13" r="2" />
      </>
    ),
    business: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
    architecture: (
      <>
        <rect x="8" y="3" width="8" height="5" rx="1" />
        <rect x="2" y="16" width="8" height="5" rx="1" />
        <rect x="14" y="16" width="8" height="5" rx="1" />
        <path d="M12 8v4M6 16v-4h12v4" />
      </>
    ),
    deployments: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M12 15V7m-4 4 4-4 4 4M7 17h10" />
      </>
    ),
    "version-control": (
      <>
        <circle cx="6" cy="5" r="2" />
        <circle cx="6" cy="19" r="2" />
        <circle cx="18" cy="5" r="2" />
        <path d="M6 7v10m12-10a6 6 0 0 1-6 6H6" />
      </>
    ),
  };

  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent" aria-hidden="true">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        focusable="false"
      >
        {glyphs[kind]}
      </svg>
    </span>
  );
}

const MONTHS: Record<string, number> = {
  ene: 0, feb: 1, mar: 2, abr: 3, may: 4, jun: 5,
  jul: 6, ago: 7, sep: 8, oct: 9, nov: 10, dic: 11,
};

function parseMonthYear(s: string): Date | null {
  if (/actualidad|presente|actual/i.test(s)) return new Date();
  const m = s.trim().match(/([a-zA-ZáéíóúÁÉÍÓÚ]{3})[a-z]*\.?\s+(\d{4})/);
  if (!m) return null;
  const mo = MONTHS[m[1].slice(0, 3).toLowerCase()];
  if (mo === undefined) return null;
  return new Date(Number(m[2]), mo, 1);
}

function durationLabel(period: string): string | null {
  const parts = period.split(/\s*[–-]\s*/);
  if (parts.length < 2) return null;
  const start = parseMonthYear(parts[0]);
  const end = parseMonthYear(parts[1]);
  if (!start || !end) return null;
  const months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());
  if (months < 0) return null;
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  const monthLabel = `${remainingMonths} mes${remainingMonths === 1 ? "" : "es"}`;
  const yearLabel = `${years} año${years === 1 ? "" : "s"}`;
  return `${yearLabel} y ${monthLabel}`;
}

const COMPANY_COLORS: Record<string, string> = {
  "EXPALSA S.A.": "#2b49e0", // cobalto
  "Seti Corp EC": "#7c3aed", // violeta
  "GuruSoft S.A.": "#d97706", // ámbar
};

const COMPANY_LOGOS: Record<string, { src: string; width: number; height: number }> = {
  "GuruSoft S.A.": { src: "/gurusoft.png", width: 500, height: 159 },
  "EXPALSA S.A.": { src: "/expalsa.svg", width: 175, height: 45 },
};

function companyColor(company: string): string {
  return COMPANY_COLORS[company] ?? "#2b49e0";
}

export function ExperienceRow({
  item,
  isLast = false,
  defaultOpen = false,
}: {
  item: ExperienceItem;
  isLast?: boolean;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const reduce = useReducedMotion();
  const hasDetail = Boolean(item.intro?.length || item.projects?.length || item.outro);
  const duration = durationLabel(item.period);
  const color = companyColor(item.company);
  const logo = COMPANY_LOGOS[item.company];

  return (
    <article className="flex gap-4 sm:gap-5">
      {/* Timeline rail: company monogram + connector */}
      <div className="flex flex-col items-center">
        <span
          className="mt-1.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
          style={{ backgroundColor: `${color}22` }}
          aria-hidden="true"
        >
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: color }}
          />
        </span>
        {!isLast && <div className="mt-2 w-px grow bg-line" aria-hidden="true" />}
      </div>

      {/* Content */}
      <div className={`min-w-0 flex-1 ${isLast ? "" : "pb-10"}`}>
        <button
          type="button"
          onClick={() => hasDetail && setOpen((v) => !v)}
          aria-expanded={hasDetail ? open : undefined}
          className={`flex w-full flex-col gap-1.5 text-left ${hasDetail ? "cursor-pointer" : "cursor-default"}`}
        >
          <div className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 className="flex items-center font-display text-xl font-semibold text-ink sm:text-2xl">
                {logo ? (
                  <Image
                    src={logo.src}
                    alt={item.company}
                    width={logo.width}
                    height={logo.height}
                    sizes="(min-width: 640px) 128px, 112px"
                    className="h-auto w-28 shrink-0 object-contain sm:w-32"
                  />
                ) : (
                  <span>{item.company}</span>
                )}
              </h3>
              <span className="font-mono text-[0.65rem] tracking-[0.06em] text-ink-faint">
                {item.location}
              </span>
            </div>
            <span
              className="font-mono text-sm font-medium leading-relaxed tracking-[0.03em] text-ink"
              suppressHydrationWarning
            >
              {item.period}
              {duration && <span className="font-semibold text-accent"> · {duration}</span>}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="font-display text-lg font-semibold leading-snug tracking-tight text-ink sm:text-xl">
              {item.role}
            </p>
            {item.current && (
              <span className="inline-flex items-center rounded-full bg-ok-soft px-2 py-0.5 font-mono text-[0.58rem] tracking-[0.12em] uppercase text-ok">
                Activo
              </span>
            )}
            {item.parallel && (
              <span className="font-mono text-[0.62rem] tracking-[0.06em] text-ink-faint italic">
                rol paralelo
              </span>
            )}
          </div>

          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-soft">
            {item.highlight}
          </p>

          {hasDetail && (
            <span className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[0.65rem] tracking-[0.1em] uppercase text-accent">
              {open ? "Ocultar detalle" : "Ver detalle"}
              <motion.span
                aria-hidden="true"
                animate={{ rotate: open ? 180 : 0 }}
                transition={{ duration: 0.25 }}
              >
                ↓
              </motion.span>
            </span>
          )}
        </button>

        <AnimatePresence initial={false}>
          {open && hasDetail && (
            <motion.div
              key="detail"
              initial={reduce ? false : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-5">
                {item.intro && item.intro.length > 0 && (
                  <ul role="list" className="space-y-2">
                    {item.intro.map((entry) => {
                      const line = typeof entry === "string" ? entry : entry.text;
                      const icon = typeof entry === "string" ? undefined : entry.icon;
                      const link = typeof entry === "string" ? undefined : entry.link;
                      const linkStart = link ? line.indexOf(link.label) : -1;

                      return (
                        <li
                          key={line}
                          className="flex gap-3 text-[0.92rem] leading-relaxed text-ink-soft"
                        >
                          {icon ? (
                            <ExperienceIcon kind={icon} />
                          ) : (
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          )}
                          <span className={icon ? "min-w-0 pt-1" : undefined}>
                            {link && linkStart >= 0 ? (
                              <>
                                {line.slice(0, linkStart)}
                                <a
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-accent underline underline-offset-4 transition-colors hover:text-accent-strong"
                                >
                                  {link.label}
                                </a>
                                {line.slice(linkStart + link.label.length)}
                              </>
                            ) : line}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                )}

                {item.projects && item.projects.length > 0 && (
                  <dl className="mt-5 grid gap-x-6 gap-y-4 rounded-xl bg-surface-2 p-5 sm:grid-cols-2">
                    {item.projects.map((project) => (
                      <div key={project.name}>
                        <dt className="font-mono text-[0.7rem] tracking-[0.06em] uppercase text-accent">
                          {project.name}
                        </dt>
                        <dd className="mt-1 text-sm leading-relaxed text-ink-soft">
                          {project.desc}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}

                {item.outro && (
                  <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                    {item.outro}
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}
