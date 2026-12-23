"use client";

import { useCallback, useEffect, useId, useRef, useState, type ComponentType } from "react";
import { useReducedMotion } from "motion/react";
import { skillGroups } from "@/data/cv";
import { StimulsoftOriginal } from "@/components/icons/stimulsoft";
import { CrystalReportsOriginal } from "@/components/icons/crystal-reports";
import { MicrosoftOriginal } from "@/components/icons/microsoft";
import { DevExpressOriginal } from "@/components/icons/devexpress";
import { SyncfusionOriginal } from "@/components/icons/syncfusion";
import { TelerikOriginal } from "@/components/icons/telerik";
import { InfragisticsOriginal } from "@/components/icons/infragistics";
import { PowerBiOriginal } from "@/components/icons/power-bi";
import { SoapUiOriginal } from "@/components/icons/soapui";
import { ClaudeOriginal, CodexOriginal, CursorOriginal } from "@/components/icons/ai-tools";

import CsharpOriginal from "devicons-react/lib/icons/CsharpOriginal";
import DotnetcoreOriginal from "devicons-react/lib/icons/DotnetcoreOriginal";
import DotNetOriginal from "devicons-react/lib/icons/DotNetOriginal";
import VisualbasicOriginal from "devicons-react/lib/icons/VisualbasicOriginal";
import JavaOriginal from "devicons-react/lib/icons/JavaOriginal";
import PhpOriginal from "devicons-react/lib/icons/PhpOriginal";
import SymfonyOriginal from "devicons-react/lib/icons/SymfonyOriginal";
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
import SqliteOriginal from "devicons-react/lib/icons/SqliteOriginal";
import EntityframeworkcoreOriginal from "devicons-react/lib/icons/EntityframeworkcoreOriginal";
import AzureOriginal from "devicons-react/lib/icons/AzureOriginal";
import AmazonwebservicesOriginalWordmark from "devicons-react/lib/icons/AmazonwebservicesOriginalWordmark";
import GitOriginal from "devicons-react/lib/icons/GitOriginal";
import RabbitmqOriginal from "devicons-react/lib/icons/RabbitmqOriginal";
import GithubOriginal from "devicons-react/lib/icons/GithubOriginal";
import VisualstudioOriginal from "devicons-react/lib/icons/VisualstudioOriginal";
import VscodeOriginal from "devicons-react/lib/icons/VscodeOriginal";
import PostmanOriginal from "devicons-react/lib/icons/PostmanOriginal";
import AndroidOriginal from "devicons-react/lib/icons/AndroidOriginal";
import AndroidstudioOriginal from "devicons-react/lib/icons/AndroidstudioOriginal";
import NetbeansOriginal from "devicons-react/lib/icons/NetbeansOriginal";
import EclipseOriginal from "devicons-react/lib/icons/EclipseOriginal";

type IconType = ComponentType<{ size?: number | string }>;

const brandIcons: Record<string, IconType> = {
  "C#": CsharpOriginal,
  ".NET Core": DotnetcoreOriginal,
  SignalR: DotNetOriginal,
  "ASP.NET MVC": DotNetOriginal,
  "Windows Forms": DotNetOriginal,
  "ASP.NET Web API": DotNetOriginal,
  "VB.NET": VisualbasicOriginal,
  Java: JavaOriginal,
  PHP: PhpOriginal,
  Symfony: SymfonyOriginal,
  Angular: AngularOriginal,
  TypeScript: TypescriptOriginal,
  JavaScript: JavascriptOriginal,
  HTML5: Html5Original,
  CSS: Css3Original,
  Bootstrap: BootstrapOriginal,
  "SQL Server": MicrosoftsqlserverPlain,
  SSMS: MicrosoftsqlserverPlain,
  MySQL: MysqlOriginal,
  Oracle: OracleOriginal,
  PostgreSQL: PostgresqlOriginal,
  SQLite: SqliteOriginal,
  "ADO.NET": DotNetOriginal,
  "Entity Framework": EntityframeworkcoreOriginal,
  "Microsoft Azure": AzureOriginal,
  AWS: AmazonwebservicesOriginalWordmark,
  "Git (branching strategy, workflows)": GitOriginal,
  RabbitMQ: RabbitmqOriginal,
  "GitHub Copilot": GithubOriginal,
  "Visual Studio 2026": VisualstudioOriginal,
  "VS Code": VscodeOriginal,
  "Android Studio": AndroidstudioOriginal,
  NetBeans: NetbeansOriginal,
  Eclipse: EclipseOriginal,
  Postman: PostmanOriginal,
  "Stimulsoft Reports": StimulsoftOriginal,
  "Crystal Reports": CrystalReportsOriginal,
  "Report Viewer": MicrosoftOriginal,
  DevExpress: DevExpressOriginal,
  Syncfusion: SyncfusionOriginal,
  Telerik: TelerikOriginal,
  Infragistics: InfragisticsOriginal,
  "Power BI": PowerBiOriginal,
  Android: AndroidOriginal,
  SoapUI: SoapUiOriginal,
  Claude: ClaudeOriginal,
  Codex: CodexOriginal,
  Cursor: CursorOriginal,
};

// Themed monochrome glyphs for skills without a brand icon.
type Glyph = "ui" | "ai" | "chart" | "report" | "api" | "code";

const fallbackKind: Record<string, Glyph> = {};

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

const shortLabels: Record<string, string> = {
  "Git (branching strategy, workflows)": "Git",
};

function SkillPill({ label }: { label: string }) {
  const Brand = brandIcons[label];
  const kind = fallbackKind[label] ?? "code";

  return (
    <span
      title={label}
      aria-label={label}
      className="skill-pill inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface px-3 py-1.5 text-[0.8125rem] font-medium text-ink-soft transition-colors hover:border-accent hover:text-ink"
    >
      <span
        aria-hidden="true"
        className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center ${
          Brand ? "" : "text-accent"
        }`}
      >
        {Brand ? <Brand size={22} /> : <FallbackIcon kind={kind} />}
      </span>
      <span>{shortLabels[label] ?? label}</span>
    </span>
  );
}

export function Skills() {
  const reduce = useReducedMotion();
  const carouselId = useId();
  const viewportRef = useRef<HTMLDivElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const isAutoplayActive = isPlaying && !isHovered && !hasFocus;

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const updateActiveIndex = () => {
      if (!viewport.clientWidth) return;
      const index = Math.max(
        0,
        Math.min(skillGroups.length - 1, Math.round(viewport.scrollLeft / viewport.clientWidth))
      );
      activeIndexRef.current = index;
      setActiveIndex(index);
    };

    const observer = new ResizeObserver(() => {
      viewport.scrollTo({
        left: activeIndexRef.current * viewport.clientWidth,
        behavior: "instant",
      });
    });
    observer.observe(viewport);
    viewport.addEventListener("scroll", updateActiveIndex, { passive: true });

    return () => {
      observer.disconnect();
      viewport.removeEventListener("scroll", updateActiveIndex);
    };
  }, []);

  const goToGroup = useCallback((index: number) => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const target = Math.max(0, Math.min(skillGroups.length - 1, index));
    viewport.scrollTo({
      left: target * viewport.clientWidth,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [reduce]);

  useEffect(() => {
    if (!isAutoplayActive || skillGroups.length < 2) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      goToGroup((activeIndexRef.current + 1) % skillGroups.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [activeIndex, goToGroup, isAutoplayActive]);

  useEffect(() => {
    const tabList = tabListRef.current;
    const tab = tabRefs.current[activeIndex];
    if (!tabList || !tab || tabList.scrollWidth <= tabList.clientWidth) return;

    tabList.scrollTo({
      left: tab.offsetLeft - (tabList.clientWidth - tab.offsetWidth) / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  }, [activeIndex, reduce]);

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label="Grupos de tecnologías y habilidades"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setIsHovered(true);
      }}
      onPointerLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
      }}
      className="overflow-hidden rounded-2xl border border-line bg-surface/80"
    >
      <div
        ref={tabListRef}
        role="tablist"
        aria-label="Grupos de tecnologías"
        className="skill-strip relative flex flex-nowrap gap-2 overflow-x-auto overscroll-x-contain border-b border-line px-5 py-3 sm:px-8"
      >
        {skillGroups.map((group, index) => (
          <button
            key={group.label}
            ref={(tab) => { tabRefs.current[index] = tab; }}
            id={`${carouselId}-tab-${index}`}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-controls={`${carouselId}-panel-${index}`}
            tabIndex={index === activeIndex ? 0 : -1}
            onClick={() => goToGroup(index)}
            onKeyDown={(event) => {
              const targets: Record<string, number> = {
                ArrowLeft: (index - 1 + skillGroups.length) % skillGroups.length,
                ArrowRight: (index + 1) % skillGroups.length,
                Home: 0,
                End: skillGroups.length - 1,
              };
              if (event.key in targets) {
                event.preventDefault();
                const target = targets[event.key];
                tabRefs.current[target]?.focus({ preventScroll: true });
                goToGroup(target);
              }
            }}
            className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              index === activeIndex
                ? "bg-accent text-accent-ink"
                : "text-ink-soft hover:bg-accent-soft hover:text-accent"
            }`}
          >
            {group.label}
          </button>
        ))}
      </div>

      <div
        ref={viewportRef}
        id={carouselId}
        onKeyDown={(event) => {
          const targets: Record<string, number> = {
            ArrowLeft: activeIndex - 1,
            ArrowRight: activeIndex + 1,
            Home: 0,
            End: skillGroups.length - 1,
          };
          if (event.key in targets) {
            event.preventDefault();
            goToGroup(targets[event.key]);
          }
        }}
        className="skill-strip flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain focus-visible:-outline-offset-4"
      >
        {skillGroups.map((group, index) => (
          <div
            key={group.label}
            id={`${carouselId}-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`${carouselId}-tab-${index}`}
            aria-hidden={index !== activeIndex}
            tabIndex={index === activeIndex ? 0 : -1}
            className="w-full min-w-0 shrink-0 snap-start snap-always p-5 focus-visible:-outline-offset-4 sm:p-8"
          >
            <ul role="list" className="flex flex-wrap gap-2.5">
              {group.items.map((label) => (
                <li key={label} className="max-w-full">
                  <SkillPill label={label} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-line px-5 py-3 sm:px-8">
        <p aria-live={isAutoplayActive ? "off" : "polite"} aria-atomic="true" className="text-xs text-ink-soft">
          <span className="font-mono text-ink">{activeIndex + 1} / {skillGroups.length}</span>
          <span className="sr-only">: {skillGroups[activeIndex].label}</span>
        </p>

        <div role="group" aria-label="Cambiar de grupo" className="flex gap-2">
          <button
            type="button"
            title={isPlaying ? "Pausar reproducción automática" : "Activar reproducción automática"}
            aria-label={isPlaying ? "Pausar reproducción automática" : "Activar reproducción automática"}
            aria-controls={carouselId}
            onClick={() => setIsPlaying((playing) => !playing)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink-soft transition-colors hover:border-accent hover:text-accent"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
              {isPlaying ? (
                <>
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </>
              ) : (
                <path d="m8 5 11 7-11 7z" />
              )}
            </svg>
          </button>
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              aria-label={direction === -1 ? "Grupo anterior" : "Grupo siguiente"}
              aria-controls={carouselId}
              disabled={direction === -1 ? activeIndex === 0 : activeIndex === skillGroups.length - 1}
              onClick={() => goToGroup(activeIndex + direction)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink-soft transition-colors hover:border-accent hover:text-accent disabled:cursor-default disabled:opacity-30 disabled:hover:border-line disabled:hover:text-ink-soft"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                <path d={direction === -1 ? "m14 7-5 5 5 5" : "m10 7 5 5-5 5"} />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
