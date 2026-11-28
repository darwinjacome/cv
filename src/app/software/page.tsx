import type { Metadata } from "next";
import Link from "next/link";
import { AltarisShowcase } from "@/components/altaris-showcase";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Software · Altaris | Darwin Jácome",
  description:
    "Conoce Altaris, software de proyección para iglesias con Biblia, alabanzas, medios y proyección en vivo a segunda pantalla. Descarga la versión de prueba.",
};

export default function SoftwarePage() {
  return (
    <div className="flex flex-1 flex-col text-ink">
      <SiteHeader softwarePage />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12 sm:px-10 sm:py-16">
        <Link href="/" className="text-sm text-ink-soft transition-colors hover:text-accent">
          <span aria-hidden="true">← </span>Volver al perfil
        </Link>
        <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Software
        </h1>
        <div className="mt-8 sm:mt-10">
          <AltarisShowcase />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
