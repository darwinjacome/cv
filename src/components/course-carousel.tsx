"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import type { Course } from "@/data/cv";

export function CourseCarousel({ courses }: { courses: readonly Course[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  function goToCourse(index: number) {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const targetIndex = Math.max(0, Math.min(index, courses.length - 1));
    const first = viewport.children[0] as HTMLElement;
    const target = viewport.children[targetIndex] as HTMLElement;
    viewport.scrollTo({
      left: target.offsetLeft - first.offsetLeft,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  }

  return (
    <section role="region" aria-roledescription="carrusel" aria-labelledby="cursos-heading" className="mt-5 min-w-0 border-t border-line pt-4">
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
            <path d="M12 5c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 1Zm0 0v15" />
          </svg>
        </span>
        <h2 id="cursos-heading" className="font-display text-sm font-semibold tracking-tight text-ink">Cursos</h2>
        <p aria-live="polite" aria-atomic="true" className="ml-auto whitespace-nowrap font-mono text-[0.65rem] tabular-nums text-ink-soft">
          <span className="font-medium text-accent">{activeIndex + 1}</span> / {courses.length}
          <span className="sr-only">: {courses[activeIndex].title}</span>
        </p>
        <div role="group" aria-label="Cambiar de curso" className="flex gap-1">
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              aria-label={direction === -1 ? "Curso anterior" : "Curso siguiente"}
              aria-controls="cursos-viewport"
              disabled={direction === -1 ? activeIndex === 0 : activeIndex === courses.length - 1}
              onClick={() => goToCourse(activeIndex + direction)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink-soft transition-colors hover:border-accent hover:text-accent disabled:cursor-default disabled:opacity-30 disabled:hover:border-line disabled:hover:text-ink-soft"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                <path d={direction === -1 ? "m14 7-5 5 5 5" : "m10 7 5 5-5 5"} />
              </svg>
            </button>
          ))}
        </div>
      </div>

      <div
        ref={viewportRef}
        id="cursos-viewport"
        role="group"
        aria-label="Cursos. Usa las flechas izquierda y derecha para navegar."
        tabIndex={0}
        onScroll={(event) => {
          const viewport = event.currentTarget;
          const first = viewport.children[0] as HTMLElement;
          const second = viewport.children[1] as HTMLElement | undefined;
          const stride = second ? second.offsetLeft - first.offsetLeft : viewport.clientWidth;
          if (stride > 0) setActiveIndex(Math.max(0, Math.min(courses.length - 1, Math.round(viewport.scrollLeft / stride))));
        }}
        onKeyDown={(event) => {
          const targets: Record<string, number> = {
            ArrowLeft: activeIndex - 1,
            ArrowRight: activeIndex + 1,
            Home: 0,
            End: courses.length - 1,
          };
          if (event.key in targets) {
            event.preventDefault();
            goToCourse(targets[event.key]);
          }
        }}
        className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain rounded-xl [scrollbar-width:none] focus-visible:-outline-offset-4 [&::-webkit-scrollbar]:hidden"
      >
        {courses.map((course, index) => (
          <article
            key={course.title}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${index + 1} de ${courses.length}`}
            aria-hidden={index !== activeIndex}
            className="w-full min-w-0 shrink-0 snap-start snap-always rounded-xl border border-line bg-surface-2/45 p-4"
          >
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.65rem] font-medium leading-relaxed text-accent">
              {course.date ? (
                <time dateTime={course.date}>
                  {new Intl.DateTimeFormat("es", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${course.date}T00:00:00Z`))}
                </time>
              ) : (
                <span>{course.period}</span>
              )}
              {course.institution && (
                <span className="inline-flex items-center gap-2 font-sans text-xs font-normal text-ink-soft">
                  <span aria-hidden="true" className="text-ink-faint">·</span>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-md border border-line bg-white" aria-hidden="true">
                    <Image src={course.logo} alt="" width={20} height={20} className="h-5 w-5 object-contain" />
                  </span>
                  {course.institution}
                </span>
              )}
            </div>
            <h3 className="mt-2 font-display text-sm font-medium leading-relaxed text-ink">{course.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
