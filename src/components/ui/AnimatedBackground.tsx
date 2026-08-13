"use client";

import { useEffect, useRef } from "react";
import { useGlobalScroll } from "@/hooks/useScrollProgress";

type Point = { x: number; y: number };

function useSmoothMouse(factor = 0.07) {
  const target = useRef<Point>({ x: 0, y: 0 });
  const current = useRef<Point>({ x: 0, y: 0 });
  const nodeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      target.current = {
        x: (event.clientX / window.innerWidth - 0.5) * 2,
        y: (event.clientY / window.innerHeight - 0.5) * 2,
      };
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    let frame = 0;
    const tick = () => {
      current.current = {
        x: current.current.x + (target.current.x - current.current.x) * factor,
        y: current.current.y + (target.current.y - current.current.y) * factor,
      };

      const node = nodeRef.current;
      if (node) {
        node.style.setProperty("--mouse-x", String(current.current.x));
        node.style.setProperty("--mouse-y", String(current.current.y));
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [factor]);

  return nodeRef;
}

export function AnimatedBackground() {
  const rootRef = useSmoothMouse(0.08);
  const { progress } = useGlobalScroll();

  useEffect(() => {
    rootRef.current?.style.setProperty("--scroll-progress", String(progress));
  }, [progress, rootRef]);

  return (
    <div
      ref={rootRef}
      className="animated-bg"
      aria-hidden
      style={{
        ["--mouse-x" as string]: 0,
        ["--mouse-y" as string]: 0,
        ["--scroll-progress" as string]: progress,
      }}
    >
      <div className="animated-bg__base" />

      <div className="animated-bg__layer animated-bg__layer--1">
        <div className="animated-bg__orb animated-bg__orb--1" />
      </div>
      <div className="animated-bg__layer animated-bg__layer--2">
        <div className="animated-bg__orb animated-bg__orb--2" />
      </div>
      <div className="animated-bg__layer animated-bg__layer--3">
        <div className="animated-bg__orb animated-bg__orb--3" />
      </div>

      <div className="animated-bg__layer animated-bg__layer--mesh">
        <div className="animated-bg__mesh" />
      </div>
      <div className="animated-bg__noise" />
      <div className="animated-bg__spotlight" />
    </div>
  );
}
