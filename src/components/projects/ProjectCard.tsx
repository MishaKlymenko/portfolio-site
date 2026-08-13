"use client";

import Link from "next/link";
import { ScrollScene } from "@/components/animations/ScrollScene";
import {
  DevicePreview,
  DevicePreviewPlaceholder,
} from "@/components/projects/DevicePreview";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const links = [
    project.url && { href: project.url, label: "Відкрити сайт" },
    project.stagingUrl && { href: project.stagingUrl, label: "Тестове середовище" },
  ].filter(Boolean) as { href: string; label: string }[];

  const category = project.nda
    ? "HealthTech · NDA"
    : project.type === "commercial"
      ? "Комерційний"
      : "Волонтерський";

  const indexLabel = String(index + 1).padStart(2, "0");

  return (
    <ScrollScene>
      {(progress) => (
        <article
          className="work-tile group"
          style={{ ["--tile-accent" as string]: project.accent }}
        >
          <div className="work-tile-accent" aria-hidden />
          <div className="work-tile-overlay" />

          <header className="work-tile-header relative z-[2]">
            <span className="work-tile-index">{indexLabel}</span>
            <div className="work-tile-meta">
              <h3 className="category">{category}</h3>
              <span className="work-tile-dot" aria-hidden />
              <p className="work-tile-subtitle">{project.subtitle}</p>
            </div>
          </header>

          <div
            className="relative z-[2] mt-8 grid gap-10 xl:grid-cols-[minmax(0,1fr)_minmax(280px,460px)] xl:items-end xl:gap-12"
            style={{ transform: `translateY(${(0.5 - progress) * 12}px)` }}
          >
            <div className="min-w-0">
              <h4 className="work-tile-title-wrap font-display text-[clamp(2rem,4.5vw,3.15rem)] font-normal leading-[1.08] tracking-[-0.02em]">
                {project.url ? (
                  <Link
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-tile-title"
                  >
                    {project.title}
                  </Link>
                ) : (
                  <span className="work-tile-title">{project.title}</span>
                )}
              </h4>

              <p className="mt-5 max-w-[520px] text-[17px] leading-[1.72] text-[#fcf7f0]/90">
                {project.summary}
              </p>

              <ul className="mt-7 flex flex-wrap gap-2">
                {project.stack.slice(0, 6).map((item) => (
                  <li key={item} className="work-tile-tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="work-tile-preview"
              style={{ transform: `translateY(${(progress - 0.5) * 18}px)` }}
            >
              {project.url ? (
                <DevicePreview
                  url={project.url}
                  title={project.title}
                  accent={project.accent}
                />
              ) : (
                <DevicePreviewPlaceholder accent={project.accent} />
              )}
            </div>
          </div>

          {links.length > 0 && (
            <footer className="relative z-[2] mt-8 flex flex-wrap gap-3 border-t border-[#fff8ee]/10 pt-6">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  {link.label}
                </Link>
              ))}
            </footer>
          )}
        </article>
      )}
    </ScrollScene>
  );
}
