"use client";

import { useGlobalScroll } from "@/hooks/useScrollProgress";

type IntroMarkProps = {
  className?: string;
};

export function IntroMark({ className }: IntroMarkProps) {
  const { progress } = useGlobalScroll();
  const drift = progress * 48;
  const open = 6 + progress * 18;
  const tilt = -4 + progress * 10;

  return (
    <svg
      viewBox="0 0 200 240"
      fill="none"
      aria-hidden
      className={className}
      style={{ transform: `translateY(${drift * -0.35}px) rotate(${tilt}deg)` }}
    >
      <defs>
        <linearGradient id="intro-mark-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9660f9" />
          <stop offset="100%" stopColor="#40f384" />
        </linearGradient>
      </defs>
      <path
        d={`M48 32 C ${48 - open} 32, 32 ${48 - open}, 32 64 L32 176 C 32 ${192 + open * 0.4}, ${48 - open * 0.5} 208, 56 208`}
        stroke="url(#intro-mark-grad)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity={0.55 + progress * 0.35}
      />
      <path
        d={`M152 32 C ${152 + open} 32, 168 ${48 - open}, 168 64 L168 176 C 168 ${192 + open * 0.4}, ${152 + open * 0.5} 208, 144 208`}
        stroke="url(#intro-mark-grad)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity={0.55 + progress * 0.35}
      />
      <rect
        x="94"
        y={72 + progress * 56}
        width="12"
        height="72"
        rx="2"
        fill="#47e98d"
        opacity={0.25 + progress * 0.35}
      />
      <circle cx="100" cy="120" r="3" fill="#fcf7f0" opacity={0.35 + progress * 0.4} />
    </svg>
  );
}
