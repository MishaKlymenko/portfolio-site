"use client";

import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type DevicePreviewProps = {
  url: string;
  title: string;
  accent: string;
};

const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 480, height: 960 },
} as const;

function ViewportIframe({
  url,
  title,
  variant,
  interactive = false,
}: {
  url: string;
  title: string;
  variant: "desktop" | "mobile";
  interactive?: boolean;
}) {
  const { width, height } = VIEWPORTS[variant];
  const hostRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.25);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const update = () => {
      const next = host.clientWidth / width;
      setScale(next > 0 ? next : 0.25);
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(host);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div ref={hostRef} className={cn("device-iframe-host", variant === "mobile" && "device-iframe-host--mobile")}>
      <div
        className={cn("device-iframe-viewport", variant === "mobile" && "device-iframe-viewport--mobile")}
        style={{
          ["--device-scale" as string]: scale,
          ["--device-vw" as string]: `${width}px`,
          ["--device-vh" as string]: `${height}px`,
        }}
      >
        <iframe
          src={url}
          title={`Прев'ю ${title} — ${variant}`}
          className={cn(
            "device-iframe",
            variant === "mobile" && "device-iframe--mobile",
            interactive && "device-iframe--interactive",
          )}
          width={width}
          height={height}
          loading="lazy"
          scrolling={variant === "desktop" ? "yes" : "no"}
          tabIndex={interactive ? 0 : -1}
          referrerPolicy="no-referrer-when-downgrade"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        />
      </div>
    </div>
  );
}

function DesktopChrome() {
  const uid = useId().replace(/:/g, "");

  return (
    <svg className="device-frame-svg device-frame-svg--desktop" viewBox="0 0 520 340" aria-hidden>
      <defs>
        <linearGradient id={`${uid}-shell`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c1c1e" />
          <stop offset="100%" stopColor="#0b0b0c" />
        </linearGradient>
        <linearGradient id={`${uid}-bar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#252528" />
          <stop offset="100%" stopColor="#17171a" />
        </linearGradient>
        <filter id={`${uid}-shadow`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="18" stdDeviation="20" floodColor="#000" floodOpacity="0.55" />
        </filter>
      </defs>
      <g filter={`url(#${uid}-shadow)`}>
        <rect x="4" y="4" width="512" height="332" rx="18" fill={`url(#${uid}-shell)`} stroke="#fff8ee" strokeOpacity="0.14" strokeWidth="1.5" />
        <rect x="4" y="4" width="512" height="48" rx="18" fill={`url(#${uid}-bar)`} />
        <rect x="4" y="36" width="512" height="16" fill={`url(#${uid}-bar)`} />
        <circle cx="30" cy="28" r="7" fill="#ff5f57" />
        <circle cx="54" cy="28" r="7" fill="#febc2e" />
        <circle cx="78" cy="28" r="7" fill="#28c840" />
        <rect x="128" y="20" width="264" height="18" rx="9" fill="#0a0a0a" stroke="#fff8ee" strokeOpacity="0.08" />
        <circle cx="144" cy="29" r="4.5" fill="#47e98d" fillOpacity="0.85" />
        <rect x="158" y="25" width="160" height="8" rx="4" fill="#fff8ee" fillOpacity="0.12" />
        <rect x="326" y="25" width="52" height="8" rx="4" fill="#fff8ee" fillOpacity="0.06" />
      </g>
    </svg>
  );
}

function PhoneChrome() {
  const uid = useId().replace(/:/g, "");

  return (
    <svg className="device-frame-svg device-frame-svg--phone" viewBox="0 0 136 278" aria-hidden>
      <defs>
        <linearGradient id={`${uid}-shell`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1a1a1d" />
          <stop offset="100%" stopColor="#09090a" />
        </linearGradient>
        <filter id={`${uid}-shadow`} x="-30%" y="-10%" width="160%" height="130%">
          <feDropShadow dx="0" dy="12" stdDeviation="14" floodColor="#000" floodOpacity="0.6" />
        </filter>
      </defs>
      <g filter={`url(#${uid}-shadow)`}>
        <rect x="3" y="3" width="130" height="272" rx="28" fill={`url(#${uid}-shell)`} stroke="#fff8ee" strokeOpacity="0.16" strokeWidth="1.5" />
        <rect x="46" y="16" width="44" height="12" rx="6" fill="#050505" stroke="#fff8ee" strokeOpacity="0.08" />
        <rect x="54" y="20" width="28" height="4" rx="2" fill="#111" />
        <rect x="48" y="258" width="40" height="4" rx="2" fill="#fff8ee" fillOpacity="0.22" />
      </g>
    </svg>
  );
}

function DeviceFrame({
  variant,
  url,
  title,
  className,
  interactive = false,
}: {
  variant: "desktop" | "mobile";
  url: string;
  title: string;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div className={className}>
      {variant === "desktop" ? <DesktopChrome /> : <PhoneChrome />}

      <div
        className={cn(
          "device-screen device-screen--iframe",
          variant === "desktop" ? "device-screen--desktop" : "device-screen--mobile",
        )}
      >
        <ViewportIframe
          url={url}
          title={title}
          variant={variant}
          interactive={interactive}
        />
        <div className="device-screen-shade" aria-hidden />
      </div>
    </div>
  );
}

export function DevicePreview({ url, title, accent }: DevicePreviewProps) {
  return (
    <div
      className="device-preview"
      style={{ ["--accent" as string]: accent }}
    >
      <DeviceFrame
        variant="desktop"
        url={url}
        title={title}
        interactive
        className="device device-desktop"
      />

      <DeviceFrame
        variant="mobile"
        url={url}
        title={title}
        className="device device-mobile"
      />
    </div>
  );
}

export function DevicePreviewPlaceholder({ accent }: { accent: string }) {
  return (
    <div className="device-preview device-preview--nda">
      <svg viewBox="0 0 520 340" className="w-full max-w-[420px] opacity-35" aria-hidden>
        <rect x="4" y="4" width="512" height="332" rx="18" fill="none" stroke="#fff8ee" strokeOpacity="0.25" strokeWidth="1.5" />
        <rect x="40" y="96" width="380" height="18" rx="5" fill={accent} opacity="0.4" />
        <rect x="40" y="130" width="300" height="11" rx="4" fill="#fff8ee" opacity="0.12" />
        <text x="260" y="230" textAnchor="middle" fill="#fff8ee" opacity="0.35" fontSize="15" fontFamily="system-ui">
          NDA
        </text>
      </svg>
    </div>
  );
}
