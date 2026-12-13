import Link from "next/link";
import { valueProposition } from "@/data/cv";

const navItems = [
  { href: "/#formacion", label: "Formación" },
  { href: "/#stack", label: "Tecnologías y habilidades" },
  { href: "/#perfil", label: valueProposition.title },
  { href: "/#experiencia", label: "Experiencia profesional" },
];

export function SiteHeader({ softwarePage = false }: { softwarePage?: boolean }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3.5 sm:px-10">
        <nav className="hidden items-center gap-3 lg:flex xl:gap-5" aria-label="Navegación principal">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap font-mono text-[0.65rem] tracking-[0.08em] text-ink-soft uppercase transition-colors hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-4">
          {softwarePage && (
            <Link
              href="/"
              className="font-mono text-xs tracking-[0.08em] text-ink-soft uppercase transition-colors hover:text-accent lg:hidden"
            >
              {valueProposition.title}
            </Link>
          )}
          <Link
            href="/software"
            aria-current={softwarePage ? "page" : undefined}
            className="rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-accent-ink transition-colors hover:bg-accent-strong"
          >
            Mis aplicaciones
          </Link>
        </div>
      </div>
    </header>
  );
}
