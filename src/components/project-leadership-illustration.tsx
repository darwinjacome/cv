import Image from "next/image";
import styles from "./project-leadership-illustration.module.css";

export function ProjectLeadershipIllustration() {
  return (
    <div className="relative isolate aspect-[3/2] overflow-hidden rounded-xl border border-line bg-[#f5f6ff]">
      <Image
        src="/project-leadership.webp"
        alt="Equipo de desarrollo conectado a un tablero de tareas, comunicación y validación de proyectos"
        width={960}
        height={640}
        sizes="(min-width: 768px) 240px, 80vw"
        className="block h-auto w-full"
      />
      <svg
        viewBox="0 0 1536 1024"
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g fill="none" stroke="#c5edff" strokeWidth="8" strokeLinecap="round">
          <path className={styles.connection} d="M267 540H290Q325 540 325 506V494Q325 459 360 459H382" />
          <path className={`${styles.connection} ${styles.connectionDelayed}`} d="M315 706H325Q348 706 348 680V676Q348 651 375 651H382" />
          <path className={styles.connection} d="M1165 615H1177Q1204 615 1204 648V652Q1204 683 1235 683H1240" />
          <path className={styles.connection} d="M776 238V290" />
        </g>

        <g className={styles.messages} fill="#d4f2ff">
          {[715, 782, 850].map((x, index) => (
            <circle key={x} cx={x} cy="153" r="12" style={{ animationDelay: `${index * -0.45}s` }} />
          ))}
        </g>

        <g className={styles.team} fill="none" stroke="#9ad5ff" strokeWidth="5">
          <circle cx="175" cy="508" r="21" />
          <circle cx="223" cy="654" r="21" />
        </g>

        <g fill="none" stroke="#b8e3ff" strokeWidth="4">
          {[440, 680, 920].flatMap((x, column) =>
            [433, 565].map((y, row) => (
              <rect
                key={`${x}-${y}`}
                className={styles.task}
                x={x + 4}
                y={y + 4}
                width="190"
                height="98"
                rx="23"
                style={{ animationDelay: `${column * 0.8 + row * 0.4}s` }}
              />
            ))
          )}
        </g>

        <g fill="none" stroke="#d8f4ff" strokeWidth="8" strokeLinecap="round">
          {[466, 705, 945].flatMap((x, column) =>
            [469, 601].map((y, row) => (
              <path
                key={`${x}-${y}`}
                className={styles.progress}
                d={`M${x + 8} ${y}h68`}
                pathLength="1"
                style={{ animationDelay: `${column * -0.5 - row * 0.25}s` }}
              />
            ))
          )}
        </g>

        <g fill="none" stroke="#c4edff" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
          {["M580 483l12 11 23-25", "M825 617l10 11 23-24", "M1065 616l11 11 23-24"].map((path, index) => (
            <path key={path} className={styles.validation} d={path} pathLength="1" style={{ animationDelay: `${index * 0.5}s` }} />
          ))}
          <path className={styles.approval} d="M1306 659l32 30 72-78" pathLength="1" strokeWidth="12" />
        </g>
      </svg>
    </div>
  );
}
