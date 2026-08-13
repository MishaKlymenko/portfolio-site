"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useGlobalScroll } from "@/hooks/useScrollProgress";

function lerp(start: number, end: number, t: number) {
  return start + (end - start) * t;
}

export function ScrollBracket() {
  const { progress } = useGlobalScroll();

  useEffect(() => {
    document.documentElement.style.setProperty("--scroll-progress", String(progress));
  }, [progress]);

  const open = lerp(6, 30, progress);
  const rotate = lerp(-8, 10, progress);
  const y = lerp(-12, 36, progress);
  const scale = lerp(0.92, 1.04, progress);
  const trail = 52 + progress * 88;
  const opacity = progress < 0.92 ? lerp(0.55, 1, progress / 0.92) : lerp(1, 0.35, (progress - 0.92) / 0.08);

  return (
    <div
      className="scroll-bracket-wrap hidden lg:block"
      aria-hidden
      style={{ opacity }}
    >
      <div
        className="scroll-bracket-inner"
        style={{ transform: `translateY(${y}px) scale(${scale})` }}
      >
        <Link href="#home" className="scroll-bracket-link" aria-label="На початок">
          <svg
            viewBox="0 0 120 220"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="scroll-bracket-svg"
            style={{ transform: `rotate(${rotate}deg)` }}
          >
            <defs>
              <linearGradient id="bracket-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#9660f9" />
                <stop offset="55%" stopColor="#6ea5c2" />
                <stop offset="100%" stopColor="#40f384" />
              </linearGradient>
            </defs>

            <line
              x1="60"
              y1="18"
              x2="60"
              y2={18 + trail}
              stroke="#fcf7f0"
              strokeOpacity={0.08 + progress * 0.12}
              strokeWidth="1"
            />

            <path
              d={`M38 24 C ${38 - open * 0.55} 24, ${22 - open * 0.45} 38, 22 54 L22 166 C ${22 - open * 0.45} 182, ${38 - open * 0.55} 196, 38 196`}
              stroke="url(#bracket-grad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d={`M82 24 C ${82 + open * 0.55} 24, ${98 + open * 0.45} 38, 98 54 L98 166 C ${98 + open * 0.45} 182, ${82 + open * 0.55} 196, 82 196`}
              stroke="url(#bracket-grad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />

            <rect
              x="52"
              y={64 + progress * 52}
              width="16"
              height="3"
              rx="1.5"
              fill="#47e98d"
              opacity={0.45 + progress * 0.4}
            />
            <rect
              x="54"
              y={72 + progress * 52}
              width="12"
              height={36 + progress * 24}
              rx="2"
              fill="#47e98d"
              opacity={0.18 + progress * 0.28}
              className="scroll-bracket-cursor"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
}
