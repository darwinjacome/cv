"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { profile } from "@/data/cv";

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } },
};

export function Hero() {
  const reduce = useReducedMotion();
  const motionProps = reduce
    ? {}
    : { variants: container, initial: "hidden" as const, animate: "show" as const };
  const childProps = reduce ? {} : { variants: item };

  return (
    <section
      id="inicio"
      className="grid grid-cols-1 scroll-mt-24 items-center gap-12 py-16 sm:py-24 md:grid-cols-[1.15fr_0.85fr] md:gap-16"
    >
      <motion.div {...motionProps}>
        <motion.p
          {...childProps}
          className="font-mono text-[0.72rem] tracking-[0.24em] uppercase text-accent"
        >
          Full Stack Engineer · Ecuador
        </motion.p>

        <motion.h1
          {...childProps}
          className="mt-5 font-display text-[2.9rem] leading-[0.98] font-bold tracking-tight text-ink sm:text-6xl md:text-[4.6rem]"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          {...childProps}
          className="mt-5 font-display text-xl font-medium text-ink-soft sm:text-2xl"
        >
          {profile.role}
          <span className="mx-2 text-ink-faint">·</span>
          {profile.roleSecondary}
        </motion.p>

        <motion.p
          {...childProps}
          className="mt-6 max-w-xl text-base leading-relaxed text-ink-soft sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.div {...childProps} className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-strong"
          >
            Contactar
            <span aria-hidden="true">→</span>
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            LinkedIn
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.35, ease }}
        className="card justify-self-stretch p-6 sm:p-7"
      >
        <div className="flex items-center justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft font-display text-lg font-bold tracking-tight text-accent">
            DJZ
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-ok-soft px-3 py-1 font-mono text-[0.65rem] tracking-[0.1em] uppercase text-ok">
            <span className="pulse-dot h-2 w-2 rounded-full bg-ok" aria-hidden="true" />
            Disponible
          </span>
        </div>

        <dl className="mt-6 space-y-4 font-mono text-sm">
          <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
            <dt className="text-ink-faint">Ubicación</dt>
            <dd className="text-right text-ink">{profile.location}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
            <dt className="text-ink-faint">Teléfono</dt>
            <dd className="text-right text-ink">{profile.phone}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
            <dt className="shrink-0 text-ink-faint">Correo</dt>
            <dd className="min-w-0 break-all text-right">
              <a
                href={`mailto:${profile.email}`}
                className="text-accent underline decoration-transparent underline-offset-4 transition hover:decoration-accent"
              >
                {profile.email}
              </a>
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
            <dt className="shrink-0 text-ink-faint">LinkedIn</dt>
            <dd className="min-w-0 break-all text-right">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent underline decoration-transparent underline-offset-4 transition hover:decoration-accent"
              >
                {profile.linkedin}
              </a>
            </dd>
          </div>
        </dl>
      </motion.div>
    </section>
  );
}
