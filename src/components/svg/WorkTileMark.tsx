"use client";

import { useId } from "react";

type WorkTileMarkProps = {
  progress: number;
  accent: string;
  index: number;
};

export function WorkTileMark({ progress, accent, index }: WorkTileMarkProps) {
  const uid = useId().replace(/:/g, "");
  const spread = 10 + progress * 34;
  const lift = (0.5 - progress) * 28;
  const rotate = -6 + progress * 12;
  const opacity = 0.35 + progress * 0.55;
  const flip = index % 2 === 1;

  return (
    <svg
      viewBox="0 0 160 160"
      fill="none"
      aria-hidden
      className="work-tile-mark"
      style={{
        transform: flip
          ? `translateY(${lift}px) rotate(${-rotate}deg) scaleX(-1)`
          : `translateY(${lift}px) rotate(${rotate}deg)`,
        opacity,
      }}
    >
      <defs>
        <linearGradient id={`${uid}-tile`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.95" />
          <stop offset="100%" stopColor="#47e98d" stopOpacity="0.75" />
        </linearGradient>
      </defs>
      <path
        d={`M24 20 C ${24 - spread * 0.35} 20, 20 ${24 - spread * 0.35}, 20 ${28 + spread * 0.15} L20 112`}
        stroke={`url(#${uid}-tile)`}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M20 ${112 + spread * 0.2} C 20 ${136 + spread * 0.25}, ${24 + spread * 0.2} 140, ${40 + spread * 0.35} 140`}
        stroke={`url(#${uid}-tile)`}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <circle
        cx={48 + progress * 18}
        cy={52 - progress * 10}
        r={3 + progress * 2}
        fill={accent}
        fillOpacity={0.5 + progress * 0.35}
      />
      <line
        x1={56 + progress * 24}
        y1={68}
        x2={96 + progress * 12}
        y2={68}
        stroke="#fcf7f0"
        strokeOpacity={0.12 + progress * 0.18}
        strokeWidth="1"
        strokeLinecap="round"
      />
      <line
        x1={56 + progress * 16}
        y1={82}
        x2={112}
        y2={82}
        stroke="#fcf7f0"
        strokeOpacity={0.08 + progress * 0.12}
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}
