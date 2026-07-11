"use client";

import { motion, useReducedMotion } from "motion/react";
import { featuredProjects } from "@/data/cv";

export function FeaturedProjects() {
  const reduce = useReducedMotion();

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {featuredProjects.map((project, i) => (
        <motion.article
          key={project.name}
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45, delay: Math.min(i * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
          whileHover={reduce ? undefined : { y: -6 }}
          className="card card-interactive flex flex-col p-6"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-semibold text-ink">
              {project.name}
            </h3>
            <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[0.6rem] tracking-[0.08em] uppercase text-accent">
              {project.tag}
            </span>
          </div>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
            {project.desc}
          </p>
          <p className="mt-4 border-t border-line pt-3 font-mono text-[0.65rem] tracking-[0.1em] uppercase text-ink-faint">
            {project.context}
          </p>
        </motion.article>
      ))}
    </div>
  );
}
