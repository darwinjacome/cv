import Image from "next/image";
import styles from "./deployment-illustration.module.css";

export function DeploymentIllustration() {
  return (
    <div className="relative isolate aspect-[3/2] overflow-hidden rounded-xl border border-line bg-[#f5f6ff]">
      <Image
        src="/deployments.webp"
        alt="Repositorio de código conectado a validación de QA, servidores de producción y despliegue en la nube"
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
        <g fill="none" stroke="#c5edff" strokeWidth="9" strokeLinecap="round">
          <path className={styles.flow} d="M490 658H515Q550 658 550 623V589Q550 552 585 552" />
          <path className={`${styles.flow} ${styles.flowDelayed}`} d="M951 552H963Q997 552 997 589V623Q997 658 1032 658H1059" />
          <path className={styles.branch} d="M277 628V530M277 596Q297 572 332 572Q367 572 383 552" />
        </g>

        <g className={styles.commits} fill="none" stroke="#99d4ff" strokeWidth="6">
          <circle cx="277" cy="490" r="29" />
          <circle cx="277" cy="664" r="29" />
          <circle cx="409" cy="550" r="29" />
        </g>

        <g fill="none" stroke="#c0ecff" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
          {[0, 110, 220].map((offset, index) => (
            <path
              key={offset}
              className={styles.check}
              d={`M673 ${422 + offset}l16 15 29-32`}
              pathLength="1"
              style={{ animationDelay: `${index * 0.4}s` }}
            />
          ))}
        </g>

        <g className={styles.serverLights} fill="#c6f2ff">
          {[481, 577, 672].flatMap((y) =>
            [1136, 1169, 1203].map((x) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="7" />
            ))
          )}
        </g>

        <g fill="none" stroke="#e1f7ff" strokeWidth="9" strokeLinecap="round">
          {[481, 577, 672].map((y, index) => (
            <path
              key={y}
              className={styles.serverBar}
              d={`M1258 ${y}h76`}
              pathLength="1"
              style={{ animationDelay: `${index * -0.5}s` }}
            />
          ))}
          <path className={styles.cloudSignal} d="M1227 397V328" />
          <path className={styles.upload} d="M1228 281V219m-22 22 22-23 22 23" pathLength="1" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}
