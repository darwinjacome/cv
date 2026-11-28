import Link from "next/link";
import { AltarisShowcase } from "@/components/altaris-showcase";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { absoluteUrl, pageMetadata, site } from "@/lib/seo";

export const metadata = pageMetadata("/software", site.software.title, site.software.description);

export default function SoftwarePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Altaris",
    description: site.software.description,
    url: absoluteUrl("/software"),
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Windows",
    inLanguage: "es",
    author: { "@type": "Person", name: site.name, url: absoluteUrl("/") },
  };

  return (
    <div className="flex flex-1 flex-col text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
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
