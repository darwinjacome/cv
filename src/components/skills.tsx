"use client";

import type { ComponentType } from "react";
import { motion, useReducedMotion } from "motion/react";
import { skillGroups } from "@/data/cv";

import CsharpOriginal from "devicons-react/lib/icons/CsharpOriginal";
import DotnetcoreOriginal from "devicons-react/lib/icons/DotnetcoreOriginal";
import DotNetOriginal from "devicons-react/lib/icons/DotNetOriginal";
import VisualbasicOriginal from "devicons-react/lib/icons/VisualbasicOriginal";
import JavaOriginal from "devicons-react/lib/icons/JavaOriginal";
import PhpOriginal from "devicons-react/lib/icons/PhpOriginal";
import AngularOriginal from "devicons-react/lib/icons/AngularOriginal";
import TypescriptOriginal from "devicons-react/lib/icons/TypescriptOriginal";
import JavascriptOriginal from "devicons-react/lib/icons/JavascriptOriginal";
import Html5Original from "devicons-react/lib/icons/Html5Original";
import Css3Original from "devicons-react/lib/icons/Css3Original";
import BootstrapOriginal from "devicons-react/lib/icons/BootstrapOriginal";
import MicrosoftsqlserverPlain from "devicons-react/lib/icons/MicrosoftsqlserverPlain";
import MysqlOriginal from "devicons-react/lib/icons/MysqlOriginal";
import OracleOriginal from "devicons-react/lib/icons/OracleOriginal";
import PostgresqlOriginal from "devicons-react/lib/icons/PostgresqlOriginal";
import EntityframeworkcoreOriginal from "devicons-react/lib/icons/EntityframeworkcoreOriginal";
import AzureOriginal from "devicons-react/lib/icons/AzureOriginal";
import GitOriginal from "devicons-react/lib/icons/GitOriginal";
import RabbitmqOriginal from "devicons-react/lib/icons/RabbitmqOriginal";
import GithubOriginal from "devicons-react/lib/icons/GithubOriginal";
import VisualstudioOriginal from "devicons-react/lib/icons/VisualstudioOriginal";
import VscodeOriginal from "devicons-react/lib/icons/VscodeOriginal";
import PostmanOriginal from "devicons-react/lib/icons/PostmanOriginal";

type IconType = ComponentType<{ size?: number | string }>;

const brandIcons: Record<string, IconType> = {
  "C#": CsharpOriginal,
  ".NET Core / ASP.NET (MVC, Web API, Web Forms)": DotnetcoreOriginal,
  "VB.NET": VisualbasicOriginal,
  Java: JavaOriginal,
  PHP: PhpOriginal,
  Angular: AngularOriginal,
  TypeScript: TypescriptOriginal,
  JavaScript: JavascriptOriginal,
  HTML5: Html5Original,
  CSS: Css3Original,
  Bootstrap: BootstrapOriginal,
  "SQL Server": MicrosoftsqlserverPlain,
  MySQL: MysqlOriginal,
  Oracle: OracleOriginal,
  PostgreSQL: PostgresqlOriginal,
  "ADO.NET": DotNetOriginal,
  "Entity Framework": EntityframeworkcoreOriginal,
  "Microsoft Azure": AzureOriginal,
  "Git (branching strategy, workflows)": GitOriginal,
  RabbitMQ: RabbitmqOriginal,
  "GitHub Copilot": GithubOriginal,
  "Visual Studio 2026": VisualstudioOriginal,
  "VS Code": VscodeOriginal,
  Postman: PostmanOriginal,
};

// Themed monochrome glyphs for skills without a brand icon.
type Glyph = "ui" | "ai" | "chart" | "report" | "api" | "code";

const fallbackKind: Record<string, Glyph> = {
  DevExpress: "ui",
  Syncfusion: "ui",
  Telerik: "ui",
  "Integración de LLMs en flujos de desarrollo": "ai",
  "Power BI": "chart",
  "Stimulsoft Reports": "report",
  "Crystal Reports": "report",
  "Report Viewer": "report",
  SoapUI: "api",
};

function FallbackIcon({ kind }: { kind: Glyph }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (kind) {
    case "ui":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case "ai":
      return (
        <svg {...common}>
          <path d="M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5 10.2 7.7z" />
          <path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />
        </svg>
      );
    case "chart":
      return (
        <svg {...common}>
          <path d="M4 20h16" />
          <rect x="5.5" y="11" width="3.2" height="6" rx="0.6" />
          <rect x="10.4" y="7" width="3.2" height="10" rx="0.6" />
          <rect x="15.3" y="13" width="3.2" height="4" rx="0.6" />
        </svg>
      );
    case "report":
      return (
        <svg {...common}>
          <path d="M6 3h8l4 4v14H6z" />
          <path d="M14 3v4h4" />
          <path d="M9 12h6M9 15.5h6M9 8.5h2" />
        </svg>
      );
    case "api":
      return (
        <svg {...common}>
          <path d="M8 4c-2 0-3 1-3 3v2c0 1.2-.7 2-2 2 1.3 0 2 .8 2 2v2c0 2 1 3 3 3" />
          <path d="M16 4c2 0 3 1 3 3v2c0 1.2.7 2 2 2-1.3 0-2 .8-2 2v2c0 2-1 3-3 3" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M9 8l-4 4 4 4M15 8l4 4-4 4" />
        </svg>
      );
  }
}

function SkillPill({ label }: { label: string }) {
  const Brand = brandIcons[label];
  const kind = fallbackKind[label] ?? "code";

  return (
    <span className="skill-pill inline-flex items-center gap-2 rounded-2xl border border-line bg-surface px-3 py-1.5 font-mono text-xs text-ink-soft transition-colors hover:border-accent hover:text-ink">
      <span
        className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center ${
          Brand ? "" : "text-accent"
        }`}
      >
        {Brand ? <Brand size={22} /> : <FallbackIcon kind={kind} />}
      </span>
      <span>{label}</span>
    </span>
  );
}

export function Skills() {
  const reduce = useReducedMotion();

  return (
    <div className="grid grid-cols-1 gap-x-10 gap-y-9 sm:grid-cols-2">
      {skillGroups.map((group, i) => (
        <motion.div
          key={group.label}
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
          className="border-t border-line pt-5"
        >
          <h3 className="font-mono text-xs tracking-[0.12em] uppercase text-ink">
            {group.label}
          </h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {group.items.map((item) => (
              <li key={item}>
                <SkillPill label={item} />
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  );
}
