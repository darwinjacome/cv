"use client";

import type { ComponentType } from "react";
import { motion } from "motion/react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import type { Project } from "@/data/cv";

import CsharpOriginal from "devicons-react/lib/icons/CsharpOriginal";
import DotNetOriginal from "devicons-react/lib/icons/DotNetOriginal";
import AngularOriginal from "devicons-react/lib/icons/AngularOriginal";
import TypescriptOriginal from "devicons-react/lib/icons/TypescriptOriginal";
import MicrosoftsqlserverPlain from "devicons-react/lib/icons/MicrosoftsqlserverPlain";
import AndroidOriginal from "devicons-react/lib/icons/AndroidOriginal";

type IconType = ComponentType<{ size?: number | string }>;

const iconMap: Record<string, IconType> = {
  csharp: CsharpOriginal,
  dotnet: DotNetOriginal,
  angular: AngularOriginal,
  typescript: TypescriptOriginal,
  sqlserver: MicrosoftsqlserverPlain,
  android: AndroidOriginal,
};

export function FeaturedProjects({ projects }: { projects: Project[] }) {
  const reduce = useReducedMotion();

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {projects.map((project, i) => (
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
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
            <div className="flex items-center gap-2">
              {project.contextUrl ? (
                <a
                  href={project.contextUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[0.65rem] tracking-[0.1em] uppercase text-ink-faint transition-colors hover:text-accent"
                >
                  {project.context}
                  <svg
                    viewBox="0 0 24 24"
                    className="h-2.5 w-2.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </a>
              ) : (
                <p className="font-mono text-[0.65rem] tracking-[0.1em] uppercase text-ink-faint">
                  {project.context}
                </p>
              )}
              {project.status && (
                <span className="rounded-full bg-ok-soft px-2 py-0.5 font-mono text-[0.55rem] font-medium uppercase tracking-[0.1em] text-ok">
                  {project.status}
                </span>
              )}
            </div>
            {project.icons && project.icons.length > 0 && (
              <div className="flex shrink-0 items-center gap-1.5">
                {project.icons.map((key) => {
                  const Icon = iconMap[key];
                  return Icon ? <Icon key={key} size={18} /> : null;
                })}
              </div>
            )}
          </div>
        </motion.article>
      ))}
    </div>
  );
}
