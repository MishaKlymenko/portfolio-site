"use client";

import { useScrollProgress } from "@/hooks/useScrollProgress";

type ScrollSceneProps = {
  children: (progress: number) => React.ReactNode;
  className?: string;
};

export function ScrollScene({ children, className }: ScrollSceneProps) {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  return (
    <div ref={ref} className={className} style={{ "--scroll-p": progress } as React.CSSProperties}>
      {children(progress)}
    </div>
  );
}
