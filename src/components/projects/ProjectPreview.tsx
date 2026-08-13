"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

type ProjectPreviewProps = {
  url: string;
  title: string;
  accent: string;
  className?: string;
};

export function ProjectPreview({
  url,
  title,
  accent,
  className,
}: ProjectPreviewProps) {
  const [src, setSrc] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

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

  const hostname = (() => {
    try {
      return new URL(url).hostname.replace("www.", "");
    } catch {
      return url;
    }
  })();

  return (
    <div className={cn("relative", className)}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] border border-[#fcf7f0]/20 bg-[#1a1a1a] shadow-[0_20px_60px_#0008] transition-transform duration-700 group-hover:-translate-y-1 group-hover:scale-[1.03]">
        {src && !failed ? (
          <Image
            src={src}
            alt={`Прев'ю ${title}`}
            fill
            sizes="(max-width: 768px) 90vw, 520px"
            className="object-cover object-top grayscale transition-[filter,transform] duration-700 group-hover:grayscale-0"
            onError={() => setFailed(true)}
            unoptimized
          />
        ) : (
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(135deg, ${accent}55, #111 62%)`,
            }}
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <p className="absolute bottom-3 left-3 text-[11px] tracking-[0.18em] text-[#fcf7f0]/70 uppercase">
          {hostname}
        </p>
      </div>
    </div>
  );
}
