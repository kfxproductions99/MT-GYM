"use client";

interface LogoProps {
  className?: string;
  animated?: boolean;
}

/**
 * Geometric athletic MT GYM crest with electric-blue neon stroke accents.
 */
export function MTLogo({ className = "size-9", animated = false }: LogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={`${className} ${animated ? "neon-pulse" : ""}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mtBlueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#56CCFF" />
          <stop offset="55%" stopColor="#00A3FF" />
          <stop offset="100%" stopColor="#0057FF" />
        </linearGradient>
      </defs>
      {/* Outer athletic hexagon frame */}
      <path
        d="M24 3L42 13V35L24 45L6 35V13L24 3Z"
        fill="#081022"
        stroke="url(#mtBlueGrad)"
        strokeWidth="2.2"
      />
      {/* Inner recessed bevel */}
      <path
        d="M24 7.5L38 15.2V32.8L24 40.5L10 32.8V15.2L24 7.5Z"
        stroke="#00A3FF"
        strokeOpacity="0.3"
        strokeWidth="1"
      />
      {/* Sharp M + T athletic monogram */}
      <path
        d="M13 31V17L19 24.5L25 17V31"
        stroke="#F4F7FB"
        strokeWidth="2.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M27.5 17H36M31.75 17V31"
        stroke="url(#mtBlueGrad)"
        strokeWidth="3"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function MTWordmark({ animated = false }: { animated?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <MTLogo className="size-9 shrink-0" animated={animated} />
      <span className="flex flex-col text-left leading-none">
        <span className="font-display text-2xl font-black uppercase tracking-[0.14em] text-bone">
          MT <span className="text-electric drop-shadow-[0_0_12px_rgba(0,163,255,0.65)]">GYM</span>
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-ash">
          Strength Club
        </span>
      </span>
    </span>
  );
}
