This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Configuración SEO

Define `NEXT_PUBLIC_SITE_URL` con la URL pública definitiva, incluyendo `https://`,
en `.env.local` para desarrollo y en las variables de entorno del alojamiento
antes de compilar para producción. Usa el dominio principal, sin rutas,
parámetros ni fragmentos. Vuelve a compilar después de cambiarlo.

La URL se utiliza para generar las URL canónicas, Open Graph y los archivos
`/sitemap.xml` y `/robots.txt`. Mientras no esté configurada, se omiten las URL
canónicas y el sitemap queda sin entradas para evitar publicar dominios de ejemplo
o `localhost` en buscadores. Los títulos, descripciones, permisos de indexación
y datos estructurados siguen disponibles.

Después de publicar, verifica el dominio en Google Search Console y envía
`https://TU_DOMINIO/sitemap.xml`, sustituyendo `TU_DOMINIO` por tu dominio real.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
