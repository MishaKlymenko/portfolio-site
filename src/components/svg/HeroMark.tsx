"use client";

type HeroMarkProps = {
  className?: string;
};

export function HeroMark({ className }: HeroMarkProps) {
  return (
    <svg
      viewBox="0 0 480 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="hero-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9660f9" />
          <stop offset="55%" stopColor="#6ea5c2" />
          <stop offset="100%" stopColor="#40f384" />
        </linearGradient>
        <filter id="hero-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* M letterform */}
      <path
        d="M24 96V24L72 72L120 24V96"
        stroke="url(#hero-grad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="svg-draw svg-draw-1"
        filter="url(#hero-glow)"
      />
      {/* K letterform */}
      <path
        d="M152 96V24M152 60L208 24M152 60L208 96"
        stroke="url(#hero-grad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="svg-draw svg-draw-2"
        filter="url(#hero-glow)"
      />
      {/* Decorative code brackets */}
      <path
        d="M248 36C232 36 220 48 220 64V80C220 88 214 94 206 94"
        stroke="#47e98d"
        strokeWidth="2"
        strokeLinecap="round"
        className="svg-draw svg-draw-3"
        opacity="0.7"
      />
      <path
        d="M432 36C448 36 460 48 460 64V80C460 88 466 94 474 94"
        stroke="#47e98d"
        strokeWidth="2"
        strokeLinecap="round"
        className="svg-draw svg-draw-4"
        opacity="0.7"
      />
      {/* Center slash */}
      <path
        d="M340 28L340 92"
        stroke="url(#hero-grad)"
        strokeWidth="2"
        strokeLinecap="round"
        className="svg-draw svg-draw-5"
        opacity="0.5"
      />
      {/* Floating nodes */}
      <circle cx="280" cy="48" r="4" fill="#9660f9" className="svg-float svg-float-1" />
      <circle cx="308" cy="72" r="3" fill="#40f384" className="svg-float svg-float-2" />
      <circle cx="372" cy="44" r="3.5" fill="#6ea5c2" className="svg-float svg-float-3" />
      <circle cx="396" cy="78" r="2.5" fill="#47e98d" className="svg-float svg-float-4" />
    </svg>
  );
}
