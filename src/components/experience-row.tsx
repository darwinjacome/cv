"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ExperienceItem } from "@/data/cv";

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
  if (months < 1) return null;
  const years = Math.floor(months / 12);
  if (years < 1) return `${months} meses`;
  return `${years} año${years > 1 ? "s" : ""}`;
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
}: {
  item: ExperienceItem;
  isLast?: boolean;
}) {
  const [open, setOpen] = useState(false);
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
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="flex flex-wrap items-center gap-3 font-display text-xl font-semibold text-ink sm:text-2xl">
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
            <span
              className="font-mono text-xs tracking-[0.06em] text-ink-faint"
              suppressHydrationWarning
            >
              {item.period}
              {duration && <span className="text-accent"> · {duration}</span>}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-ink-soft">{item.role}</p>
            <span className="font-mono text-[0.65rem] tracking-[0.06em] text-ink-faint">
              {item.location}
            </span>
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
                  <ul className="space-y-2">
                    {item.intro.map((line) => (
                      <li
                        key={line}
                        className="flex gap-3 text-[0.92rem] leading-relaxed text-ink-soft"
                      >
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        <span>{line}</span>
                      </li>
                    ))}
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
