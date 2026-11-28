import Link from "next/link";
import { profile } from "@/data/cv";

const navItems = [
  { href: "/#perfil", label: "Perfil" },
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#experiencia", label: "Experiencia" },
  { href: "/#stack", label: "Stack" },
  { href: "/#formacion", label: "Formación" },
  { href: "/software", label: "Software" },
];

export function SiteHeader({ softwarePage = false }: { softwarePage?: boolean }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-3.5 sm:px-10">
        <Link href="/" className="font-display text-sm font-bold tracking-tight text-ink">
          Darwin Jácome
        </Link>
        <nav className="hidden items-center gap-5 lg:flex" aria-label="Navegación principal">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={softwarePage && item.href === "/software" ? "page" : undefined}
              className={`font-mono text-xs tracking-[0.08em] uppercase transition-colors hover:text-accent ${softwarePage && item.href === "/software" ? "text-accent" : "text-ink-soft"}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-4">
          <Link
            href={softwarePage ? "/" : "/software"}
            className="font-mono text-xs tracking-[0.08em] text-ink-soft uppercase transition-colors hover:text-accent lg:hidden"
          >
            {softwarePage ? "Perfil" : "Software"}
          </Link>
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-accent-ink transition-colors hover:bg-accent-strong"
          >
            Contacto
          </a>
        </div>
      </div>
    </header>
  );
}
