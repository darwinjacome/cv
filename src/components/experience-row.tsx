"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ExperienceItem } from "@/data/cv";

export function ExperienceRow({ item }: { item: ExperienceItem }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const hasDetail = Boolean(item.intro || item.projects || item.outro);

  return (
    <article className="relative pb-10 pl-8 last:pb-0 sm:pl-10">
      {/* Timeline node */}
      <span
        className={`absolute left-[-4.5px] top-2 h-[9px] w-[9px] rounded-full ${
          item.current ? "pulse-dot bg-ok" : "border border-line-strong bg-surface"
        }`}
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={() => hasDetail && setOpen((v) => !v)}
        aria-expanded={hasDetail ? open : undefined}
        className={`flex w-full flex-col gap-1.5 text-left ${hasDetail ? "cursor-pointer" : "cursor-default"}`}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">
            {item.company}
          </h3>
          <span className="font-mono text-xs tracking-[0.06em] text-ink-faint">
            {item.period}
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
              {item.intro && (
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

              {item.projects && (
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
    </article>
  );
}
