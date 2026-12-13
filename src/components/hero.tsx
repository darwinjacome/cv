"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { CountUp } from "@/components/count-up";
import { education, profile } from "@/data/cv";
import { CAREER_START_DATE } from "@/lib/experience";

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
  const waNumber = profile.phone.replace(/\D/g, "");
  const motionProps = reduce
    ? {}
    : { variants: container, initial: "hidden" as const, animate: "show" as const };
  const childProps = reduce ? {} : { variants: item };

  return (
    <section
      id="inicio"
      className="grid grid-cols-1 scroll-mt-24 items-center gap-12 py-16 sm:py-24 md:grid-cols-[1fr_0.95fr] md:gap-12"
    >
      <motion.div {...motionProps}>
        <motion.h1
          {...childProps}
          className="font-display text-[2.9rem] leading-[0.98] font-bold tracking-tight text-ink sm:text-6xl md:text-[4.6rem]"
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
          <div className="flex items-center gap-3">
            <span className="font-display text-4xl font-bold tracking-tight text-accent sm:text-5xl">
              <CountUp startDate={CAREER_START_DATE} />
            </span>
            <span className="font-mono text-[0.65rem] leading-relaxed tracking-[0.1em] text-ink-soft uppercase">
              Años de<br />experiencia
            </span>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[0.65rem] font-medium tracking-[0.14em] text-ink-soft">
            <svg
              viewBox="0 0 12 8"
              className="h-3 w-[18px] shrink-0 overflow-hidden rounded-[2px]"
              aria-hidden="true"
            >
              <rect width="12" height="8" fill="#ffdd00" />
              <rect y="4" width="12" height="2" fill="#034ea2" />
              <rect y="6" width="12" height="2" fill="#ed1c24" />
            </svg>
            EC
          </span>
        </div>

        <dl className="mt-6 space-y-4 font-mono text-[0.8rem]">
          <div className="flex items-baseline justify-between gap-3 border-t border-line pt-4">
            <dt className="shrink-0 text-ink-faint">Ubicación</dt>
            <dd className="text-right text-ink">{profile.location}</dd>
          </div>
          <div className="flex items-baseline justify-between gap-3 border-t border-line pt-4">
            <dt className="shrink-0 text-ink-faint">Teléfono</dt>
            <dd className="min-w-0 text-right">
              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Escribir a ${profile.phone} por WhatsApp`}
                className="group inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 shrink-0 text-[#25d366]"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.5 14.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.29-.76.96-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.4-1.48-.89-.8-1.49-1.77-1.66-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.53.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.56-.35z" />
                  <path d="M12 2a10 10 0 00-8.53 15.26L2 22l4.87-1.44A10 10 0 1012 2zm0 18.15a8.14 8.14 0 01-4.15-1.14l-.3-.18-2.84.84.83-2.76-.19-.29A8.15 8.15 0 1112 20.15z" />
                </svg>
                <span className="underline decoration-transparent underline-offset-4 transition group-hover:decoration-accent">
                  {profile.phone}
                </span>
              </a>
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3 border-t border-line pt-4">
            <dt className="shrink-0 text-ink-faint">Correo</dt>
            <dd className="min-w-0 break-words text-right">
              <a
                href={`mailto:${profile.email}`}
                className="text-accent underline decoration-transparent underline-offset-4 transition hover:decoration-accent"
              >
                {profile.email}
              </a>
            </dd>
          </div>
        </dl>

        <div id="formacion" className="mt-5 flex scroll-mt-24 items-start gap-3 border-t border-line pt-5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <path d="m2 9 10-5 10 5-10 5L2 9Z" />
              <path d="M6 11v6c3.5 2.7 8.5 2.7 12 0v-6M22 9v7" />
            </svg>
          </span>
          <div className="min-w-0">
            <h2 className="font-display text-sm font-semibold leading-snug text-ink">
              Formación
            </h2>
            <p className="mt-1 text-sm font-medium leading-snug text-ink">{education.degree}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-soft">
              {education.institution}
            </p>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.65rem] text-ink-faint">
              <span>{education.period}</span>
              <span aria-hidden="true">·</span>
              <span>{education.location}</span>
            </p>
          </div>
        </div>
        <ul role="list" className="mt-5 space-y-5 border-t border-line pt-5">
          {education.courses.map((course) => (
            <li key={course.title} className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
                  <path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15" />
                </svg>
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-sm font-semibold leading-snug text-ink">Cursos</h3>
                <p className="mt-1 text-sm font-medium leading-snug text-ink">{course.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft">{course.institution}</p>
                <time dateTime={course.date} className="mt-1.5 block font-mono text-[0.65rem] text-ink-faint">
                  {course.date.split("-").reverse().join("/")}
                </time>
              </div>
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
