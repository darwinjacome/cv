import type { Metadata } from "next";

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteUrl = configuredUrl ? new URL(configuredUrl) : undefined;

if (siteUrl && !["https:", "http:"].includes(siteUrl.protocol)) {
  throw new Error("NEXT_PUBLIC_SITE_URL debe ser una URL pública con https:// o http://.");
}

export const site = {
  name: "Darwin Jácome Zavala",
  title: "Darwin Jácome Zavala | Líder técnico y Full Stack Developer",
  description:
    "Darwin Jácome, líder técnico y Full Stack Developer en Ecuador. Desarrollo de software empresarial con .NET, Angular, Azure e integración de IA generativa.",
  software: {
    title: "Altaris: software de proyección para iglesias | Darwin Jácome",
    description:
      "Conoce Altaris, software de proyección para iglesias con Biblia, alabanzas, medios y proyección en vivo a segunda pantalla. Descarga la versión de prueba.",
  },
};

export function absoluteUrl(path: string): string | undefined {
  return siteUrl ? new URL(path, siteUrl).toString() : undefined;
}

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = absoluteUrl(path);

  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: "website",
      locale: "es_EC",
      siteName: site.name,
      title,
      description,
      url,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}
