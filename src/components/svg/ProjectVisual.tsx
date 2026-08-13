"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import type { ProjectVisualType } from "@/data/project-visuals";
import { useScrollProgress } from "@/hooks/useScrollProgress";

type ProjectVisualProps = {
  type: ProjectVisualType;
  accent: string;
  previewUrl?: string;
  title: string;
};

function PreviewImage({ url, title }: { url: string; title: string }) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`/api/site-preview?url=${encodeURIComponent(url)}`)
      .then((r) => r.json())
      .then((d: { image?: string | null }) => {
        if (active && d.image) setSrc(d.image);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [url]);

  if (!src) return null;

  return (
    <Image
      src={src}
      alt={title}
      fill
      unoptimized
      sizes="400px"
      className="object-cover object-top"
    />
  );
}

function BrowserChrome({ children }: { children?: React.ReactNode }) {
  return (
    <g>
      <rect x="0" y="0" width="320" height="24" rx="6" fill="#1a1a1a" />
      <circle cx="14" cy="12" r="4" fill="#ff5f57" />
      <circle cx="28" cy="12" r="4" fill="#febc2e" />
      <circle cx="42" cy="12" r="4" fill="#28c840" />
      <rect x="60" y="7" width="180" height="10" rx="5" fill="#2a2a2a" />
      {children}
    </g>
  );
}

function WireLayer({
  progress,
  offset,
  opacity,
  children,
}: {
  progress: number;
  offset: number;
  opacity: number;
  children: React.ReactNode;
}) {
  const y = (1 - progress) * offset;
  return (
    <g
      style={{
        transform: `translateY(${y}px)`,
        opacity: opacity + progress * (1 - opacity),
      }}
    >
      {children}
    </g>
  );
}

export function ProjectVisual({ type, accent, previewUrl, title }: ProjectVisualProps) {
  const uid = useId().replace(/:/g, "");
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const hoverLayer = Math.min(1, progress * 1.4);
  const gradId = `pg-${uid}`;
  const clipId = `screen-${uid}`;

  return (
    <div ref={ref} className="project-visual relative w-full max-w-[360px] justify-self-end">
      <svg
        viewBox="0 0 360 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="project-visual-svg w-full"
        aria-hidden
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.9" />
            <stop offset="100%" stopColor="#111" stopOpacity="0.2" />
          </linearGradient>
          <clipPath id={clipId}>
            <rect x="20" y="32" width="320" height="188" rx="4" />
          </clipPath>
        </defs>

        {/* Back plate */}
        <WireLayer progress={progress} offset={28} opacity={0.35}>
          <rect
            x="8"
            y="12"
            width="344"
            height="216"
            rx="12"
            stroke="#fcf7f0"
            strokeWidth="1.5"
            strokeOpacity="0.25"
            fill="none"
          />
        </WireLayer>

        {/* Main device frame */}
        <WireLayer progress={progress} offset={18} opacity={0.55}>
          <rect x="12" y="16" width="336" height="208" rx="10" fill="#0d0d0d" stroke="#fcf7f0" strokeWidth="2" />
          <BrowserChrome />
        </WireLayer>

        {/* Screen content area */}
        <g clipPath={`url(#${clipId})`}>
          <rect x="20" y="32" width="320" height="188" fill={`url(#${gradId})`} />

          {type === "education" && (
            <g opacity={0.5 + hoverLayer * 0.5}>
              {[0, 1, 2, 3].map((i) => (
                <rect
                  key={i}
                  x={36}
                  y={48 + i * 36}
                  width={200 - i * 20}
                  height="10"
                  rx="2"
                  fill="#fcf7f0"
                  opacity={0.25 + progress * 0.35}
                  style={{ transform: `translateX(${(1 - progress) * (12 + i * 4)}px)` }}
                />
              ))}
              <circle cx="300" cy="180" r="28" fill={accent} opacity="0.35" />
              <path d="M288 180h24M300 168v24" stroke="#47e98d" strokeWidth="2" />
            </g>
          )}

          {type === "media" && (
            <g>
              {[0, 1, 2].map((col) =>
                [0, 1, 2].map((row) => (
                  <rect
                    key={`${col}-${row}`}
                    x={36 + col * 96}
                    y={48 + row * 52}
                    width="80"
                    height="40"
                    rx="4"
                    fill={row === 0 ? accent : "#fcf7f0"}
                    opacity={0.15 + progress * 0.45}
                    style={{
                      transform: `translateY(${(1 - progress) * (8 + row * 6)}px)`,
                    }}
                  />
                )),
              )}
            </g>
          )}

          {type === "ecommerce" && (
            <g>
              <rect x="36" y="48" width="120" height="120" rx="6" fill={accent} opacity={0.25 + progress * 0.3} />
              {[0, 1, 2].map((i) => (
                <rect
                  key={i}
                  x={176 + i * 44}
                  y={48}
                  width="36"
                  height="36"
                  rx="4"
                  fill="#fcf7f0"
                  opacity={0.12 + progress * 0.3}
                />
              ))}
              <rect
                x="36"
                y="184"
                width="248"
                height="24"
                rx="12"
                fill="#47e98d"
                opacity={0.25 + progress * 0.55}
                style={{ transform: `scaleX(${0.6 + progress * 0.4})`, transformOrigin: "36px 196px" }}
              />
            </g>
          )}

          {type === "platform" && (
            <g>
              <circle cx="180" cy="120" r="36" fill={accent} opacity={0.3 + progress * 0.35} />
              {[0, 60, 120, 180, 240, 300].map((deg, i) => {
                const rad = (deg * Math.PI) / 180;
                const x = 180 + Math.cos(rad) * (50 + progress * 20);
                const y = 120 + Math.sin(rad) * (40 + progress * 16);
                return (
                  <g key={deg}>
                    <line x1="180" y1="120" x2={x} y2={y} stroke="#47e98d" strokeWidth="1" opacity={0.25 + progress * 0.4} />
                    <circle cx={x} cy={y} r="6" fill="#9660f9" opacity={0.4 + progress * 0.5} />
                  </g>
                );
              })}
            </g>
          )}

          {type === "corporate" && (
            <g>
              <rect x="36" y="48" width="288" height="56" rx="4" fill={accent} opacity={0.2 + progress * 0.35} />
              {[0, 1, 2].map((i) => (
                <rect
                  key={i}
                  x={36 + i * 100}
                  y="120"
                  width="88"
                  height="72"
                  rx="4"
                  stroke="#fcf7f0"
                  strokeWidth="1"
                  strokeOpacity={0.15 + progress * 0.35}
                  fill="none"
                />
              ))}
            </g>
          )}

          {type === "industrial" && (
            <g>
              {[0, 1, 2, 3, 4].map((i) => (
                <rect
                  key={i}
                  x={40 + i * 56}
                  y={160 - progress * 80 - i * 8}
                  width="40"
                  height={40 + i * 12}
                  rx="2"
                  fill={i % 2 ? accent : "#47e98d"}
                  opacity={0.2 + progress * 0.45}
                />
              ))}
              <path
                d="M36 196 H324"
                stroke="#fcf7f0"
                strokeWidth="1"
                strokeOpacity={0.2 + progress * 0.4}
                strokeDasharray="6 6"
              />
            </g>
          )}
        </g>

        {/* Foreground accent line */}
        <line
          x1="20"
          y1={220 - progress * 12}
          x2={20 + progress * 320}
          y2="220"
          stroke="#47e98d"
          strokeWidth="2"
          strokeLinecap="round"
          opacity={0.4 + progress * 0.6}
        />
      </svg>

      {previewUrl && (
        <div
          className="project-visual-preview pointer-events-none absolute overflow-hidden rounded-md border border-[#fcf7f0]/15"
          style={{
            top: "13%",
            left: "5.5%",
            width: "89%",
            height: "78%",
            ["--preview-opacity" as string]: 0.15 + hoverLayer * 0.65,
            transform: `translateY(${(1 - progress) * 16}px) scale(${0.96 + progress * 0.04})`,
          }}
        >
          <div className="relative h-full w-full">
            <PreviewImage url={previewUrl} title={title} />
          </div>
        </div>
      )}
    </div>
  );
}
