import { profile } from "@/data/cv";

const features = [
  "Biblia en múltiples versiones",
  "Alabanzas por artista o canción",
  "Medios y diapositivas",
  "Proyección en vivo a segunda pantalla",
];

function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12.5l4 4 10-11" />
    </svg>
  );
}

function AltarisMockup() {
  return (
    <svg
      viewBox="0 0 720 452"
      className="h-auto w-full"
      role="img"
      aria-label="Interfaz de Altaris: panel de Biblia, versículo proyectado y panel de Alabanzas"
    >
      {/* Window */}
      <rect x="1" y="1" width="718" height="450" rx="16" fill="#0f1218" stroke="#272c36" strokeWidth="1.5" />

      {/* Title bar */}
      <path d="M20 30 L28 12 L36 30 Z" fill="#f97316" />
      <path d="M26 30 L28 25 L30 30 Z" fill="#0f1218" />
      <text x="44" y="27" fill="#f4f6fc" fontFamily="sans-serif" fontSize="15" fontWeight="700">Altaris</text>
      <rect x="590" y="12" width="116" height="18" rx="9" fill="#10b981" fillOpacity="0.16" />
      <circle cx="602" cy="21" r="2.5" fill="#34d399" />
      <text x="612" y="24.5" fill="#34d399" fontFamily="monospace" fontSize="8" letterSpacing="1">PROYECTAR EN VIVO</text>
      <line x1="1" y1="40" x2="719" y2="40" stroke="#1c212b" />

      {/* Left panel — Biblia */}
      <text x="20" y="73" fill="#eef2fc" fontFamily="sans-serif" fontSize="17" fontWeight="700">BIBLIA</text>
      <text x="20" y="97" fill="#6b7280" fontFamily="monospace" fontSize="9">Versión</text>
      <rect x="18" y="103" width="200" height="24" rx="6" fill="#171b23" stroke="#2a2f3a" />
      <text x="30" y="119" fill="#cbd5e1" fontFamily="monospace" fontSize="10.5">Reina-Valera 1960</text>
      <text x="203" y="119" fill="#6b7280" fontFamily="monospace" fontSize="10">▾</text>
      <text x="20" y="151" fill="#6b7280" fontFamily="monospace" fontSize="9">Buscar libro o versículo</text>
      <rect x="18" y="157" width="200" height="24" rx="6" fill="#171b23" stroke="#2a2f3a" />
      <text x="30" y="173" fill="#4b5563" fontFamily="monospace" fontSize="9">Ej. Juan 3:16</text>

      {/* Center — projection */}
      <rect x="232" y="41" width="254" height="363" fill="#000000" />
      <text x="359" y="176" fill="#fbbf24" fontFamily="monospace" fontSize="12" letterSpacing="3" textAnchor="middle">JUAN 3:16</text>
      <g fill="#ffffff" fontFamily="sans-serif" fontSize="12.5" textAnchor="middle">
        <text x="359" y="208">Porque de tal manera</text>
        <text x="359" y="228">amó Dios al mundo, que</text>
        <text x="359" y="248">ha dado a su Hijo</text>
        <text x="359" y="268">unigénito, para que todo</text>
        <text x="359" y="288">aquel que en él cree…</text>
      </g>

      {/* Right panel — Alabanzas */}
      <rect x="486" y="41" width="3" height="363" fill="#f59e0b" />
      <text x="504" y="73" fill="#eef2fc" fontFamily="sans-serif" fontSize="17" fontWeight="700">ALABANZAS</text>
      <text x="504" y="97" fill="#6b7280" fontFamily="monospace" fontSize="9">Buscar artista o canción</text>
      <rect x="502" y="103" width="128" height="24" rx="6" fill="#171b23" stroke="#2a2f3a" />
      <rect x="636" y="103" width="66" height="24" rx="6" fill="#2563eb" />
      <text x="669" y="119" fill="#ffffff" fontFamily="monospace" fontSize="8.5" textAnchor="middle">Buscar</text>
      <rect x="502" y="140" width="200" height="26" rx="6" fill="#141821" />
      <rect x="502" y="172" width="200" height="26" rx="6" fill="#141821" />
      <rect x="502" y="204" width="200" height="26" rx="6" fill="#141821" />

      {/* Bottom bar */}
      <line x1="1" y1="404" x2="719" y2="404" stroke="#1c212b" />
      <rect x="548" y="414" width="160" height="26" rx="7" fill="#1b2029" stroke="#2a2f3a" />
      <text x="628" y="431" fill="#e5e7eb" fontFamily="monospace" fontSize="10" textAnchor="middle">▶ Proyectar en vivo</text>
    </svg>
  );
}

export function AltarisShowcase() {
  const mailHref = `mailto:${profile.email}?subject=${encodeURIComponent("Consulta sobre Altaris")}`;

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_24px_60px_-30px_rgb(20_23_31/0.3)]">
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12 lg:p-10">
        {/* Info */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-ok-soft px-3 py-1 font-mono text-[0.62rem] font-medium uppercase tracking-[0.14em] text-ok">
            Producto en venta
          </span>
          <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Altaris
          </h3>
          <p className="mt-3 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
            Software de proyección para iglesias: versículos, alabanzas, medios y
            multipantalla en vivo, en una interfaz moderna y rápida.
          </p>

          <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm text-ink">
                <Check />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/altaris-trial.zip"
              download="Altaris-Trial.zip"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-strong"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5M4 21h16" />
              </svg>
              Descargar prueba
            </a>
            <a
              href={mailHref}
              className="inline-flex items-center rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Más información
            </a>
          </div>
        </div>

        {/* App mockup */}
        <div className="rounded-2xl bg-gradient-to-br from-surface-2 to-accent-soft p-3 sm:p-4">
          <div className="overflow-hidden rounded-xl shadow-[0_18px_40px_-18px_rgb(20_23_31/0.55)]">
            <AltarisMockup />
          </div>
        </div>
      </div>
    </div>
  );
}
