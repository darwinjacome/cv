"use client";

import Image from "next/image";
import { useId } from "react";
import styles from "./operational-continuity.module.css";

export function OperationalContinuity() {
  const screenId = useId();
  const screenClipId = `${screenId}-clip`;

  return (
    <div
      className={`${styles.illustration} relative isolate aspect-[3/2] overflow-hidden rounded-xl border border-line bg-[#f5f6ff]`}
    >
      <div className={styles.artwork}>
        <Image
          src="/operational-continuity.webp"
          alt="Servidores protegidos por un escudo, con monitoreo, gestión de usuarios y herramientas de soporte"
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
          <defs>
            <linearGradient id={screenId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#203dc5" />
              <stop offset="1" stopColor="#2e55e8" />
            </linearGradient>
            <clipPath id={screenClipId}>
              <rect x="397" y="72" width="165" height="100" rx="5" />
            </clipPath>
          </defs>

          <rect x="397" y="72" width="165" height="100" rx="5" fill={`url(#${screenId})`} />
          <g clipPath={`url(#${screenClipId})`}>
            <path className={styles.screenScan} d="M397 72V172" stroke="#b7e6ff" strokeWidth="14" />
          </g>
          <path
            d="M407 126H444L453 135L473 84L487 158L502 120L512 126H553"
            fill="none"
            stroke="#9cc5ff"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.18"
          />
          <path
            className={styles.heartbeat}
            d="M407 126H444L453 135L473 84L487 158L502 120L512 126H553"
            pathLength="1"
            fill="none"
            stroke="white"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <g fill="none" stroke="#c3e6ff" strokeWidth="7" strokeLinecap="round">
            <path className={styles.connection} d="M375 148H341Q315 148 315 174V222" />
            <path className={styles.connection} d="M585 148H619Q643 148 643 174V222" />
            <path className={styles.connection} d="M214 304H185Q156 304 156 334V369" />
            <path className={styles.connection} d="M744 304H775Q803 304 803 334V362" />
            <path className={styles.connection} d="M237 464H279Q309 464 309 436" />
            <path className={styles.connection} d="M661 436Q661 464 690 464H755" />
          </g>

          <g className={styles.lights} fill="#c7f1ff">
            {[274, 334, 395].flatMap((y) =>
              [268, 286, 302, 607, 625, 641].map((x) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />
              ))
            )}
          </g>

          <g fill="none" stroke="#dcf5ff" strokeWidth="7" strokeLinecap="round">
            {[274, 334, 395].flatMap((y) =>
              [330, 669].map((x) => (
                <path key={`${x}-${y}`} className={styles.meter} d={`M${x} ${y}h40`} pathLength="1" />
              ))
            )}
          </g>

          <g fill="none" stroke="#6a9aff" strokeWidth="3">
            <ellipse className={styles.orbit} cx="480" cy="535" rx="300" ry="45" />
            <circle className={styles.halo} cx="480" cy="390" r="98" />
            <circle className={`${styles.halo} ${styles.haloDelayed}`} cx="480" cy="390" r="98" />
          </g>

          <path
            className={styles.shield}
            d="m438 386 26 26 63-63"
            fill="none"
            stroke="#86b8ff"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g fill="#689aff">
            {[[245, 190], [710, 195], [122, 310], [845, 310], [350, 475], [600, 478]].map(([x, y], index) => (
              <circle key={`${x}-${y}`} className={styles.particle} cx={x} cy={y} r="6" style={{ animationDelay: `${index * -0.5}s` }} />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
