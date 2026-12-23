import Image from "next/image";
import styles from "./business-vision-illustration.module.css";

export function BusinessVisionIllustration() {
  return (
    <div className="relative isolate aspect-[3/2] overflow-hidden rounded-xl border border-line bg-[#fafbff]">
      <Image
        src="/business-vision.webp"
        alt="Objetivo de negocio conectado con comunicación ejecutiva, crecimiento y soluciones de software"
        width={960}
        height={640}
        sizes="(min-width: 768px) 240px, 80vw"
        className="block h-auto w-full"
      />
      <svg
        viewBox="0 0 960 640"
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g fill="none" stroke="#c8eeff" strokeWidth="5" strokeLinecap="round">
          <path className={styles.connection} d="M473 199V277" />
          <path className={styles.connection} d="M204 451V473Q204 497 232 497H340" />
          <path className={`${styles.connection} ${styles.connectionDelayed}`} d="M598 497H711Q740 497 740 470V462" />
        </g>

        <g className={styles.messages} fill="#d9f4ff">
          {[393, 423, 454].map((x, index) => (
            <circle key={x} cx={x} cy="145" r="7" style={{ animationDelay: `${index * -0.35}s` }} />
          ))}
          {[510, 539, 569].map((x, index) => (
            <circle key={x} cx={x} cy="98" r="6" style={{ animationDelay: `${(index + 3) * -0.35}s` }} />
          ))}
        </g>

        <g fill="none" stroke="#c3eaff" strokeWidth="6" strokeLinecap="round">
          <path className={styles.growth} d="M96 352Q175 326 231 256" pathLength="1" />
          {["M118 416V390", "M176 403V355", "M236 394V310"].map((path, index) => (
            <path key={path} className={styles.bar} d={path} pathLength="1" style={{ animationDelay: `${index * 0.3}s` }} />
          ))}
        </g>

        <g fill="none" stroke="#9ed4ff">
          <ellipse className={styles.targetRing} cx="471" cy="402" rx="106" ry="92" strokeWidth="5" pathLength="1" />
          <ellipse className={styles.targetPulse} cx="471" cy="402" rx="27" ry="23" strokeWidth="4" />
          <ellipse className={`${styles.targetPulse} ${styles.targetPulseDelayed}`} cx="471" cy="402" rx="27" ry="23" strokeWidth="4" />
          <path className={styles.arrow} d="M575 280L472 400" strokeWidth="5" strokeLinecap="round" />
        </g>

        <g fill="none" stroke="#e1f5ff" strokeWidth="6" strokeLinecap="round">
          {[0, 24, 48].map((offset, index) => (
            <path
              key={offset}
              className={styles.dashboard}
              d={`M792 ${338 + offset}l72 6`}
              pathLength="1"
              style={{ animationDelay: `${index * -0.5}s` }}
            />
          ))}
        </g>
        <g className={styles.status} fill="#c4edff">
          {[[708, 286], [728, 289], [749, 291]].map(([x, y], index) => (
            <circle key={x} cx={x} cy={y} r="4" style={{ animationDelay: `${index * -0.6}s` }} />
          ))}
        </g>
      </svg>
    </div>
  );
}
