"use client";

import { useGlobalScroll } from "@/hooks/useScrollProgress";

type SectionWaveProps = {
  flip?: boolean;
  className?: string;
  offset?: number;
};

export function SectionWave({ flip, className, offset = 0 }: SectionWaveProps) {
  const { progress } = useGlobalScroll();
  const drift = (progress - 0.5 + offset) * 36;

  return (
    <svg
      viewBox="0 0 1440 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="none"
      aria-hidden
      style={{
        transform: `${flip ? "scaleY(-1) " : ""}translateY(${drift}px)`,
      }}
    >
      <path
        d="M0 40C240 80 480 0 720 40C960 80 1200 0 1440 40V80H0V40Z"
        fill="url(#wave-grad)"
        opacity="0.1"
      />
      <path
        d="M0 52C320 20 520 68 720 44C920 20 1120 64 1440 36V80H0V52Z"
        fill="url(#wave-grad)"
        opacity="0.05"
      />
      <defs>
        <linearGradient id="wave-grad" x1="0" y1="0" x2="1440" y2="0">
          <stop stopColor="#9660f9" />
          <stop stopColor="#40f384" />
        </linearGradient>
      </defs>
    </svg>
  );
}
