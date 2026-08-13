"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { homeNavLink, navLinks } from "@/data/navigation";
import { cn } from "@/lib/cn";

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <aside className="side-nav hidden lg:flex" aria-label="Навігація">
        <nav className="side-nav__inner">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="side-nav__link font-display"
            >
              <span className="side-nav__label">{link.label}</span>
            </Link>
          ))}
        </nav>
        <span className="side-nav__rail" aria-hidden />
      </aside>

      <header className="mobile-nav-bar pointer-events-none fixed inset-x-0 top-0 z-50 lg:hidden">
        <div className="flex justify-end px-5 py-5 sm:px-10">
          <button
            type="button"
            aria-label={open ? "Закрити меню" : "Відкрити меню"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="pointer-events-auto relative z-[110] flex h-12 w-12 items-center justify-center"
          >
            <span className="relative flex h-4 w-[22px] flex-col justify-between">
              <span
                className={cn(
                  "burger-line",
                  open && "translate-y-[7px] rotate-45",
                )}
              />
              <span className={cn("burger-line", open && "opacity-0")} />
              <span
                className={cn(
                  "burger-line",
                  open && "-translate-y-[7px] -rotate-45",
                )}
              />
            </span>
          </button>
        </div>
      </header>

      {open && (
        <div
          className="menu-full fixed inset-0 z-[100] flex flex-col justify-center bg-[#111]/95 px-8 backdrop-blur-md lg:hidden"
          role="dialog"
          aria-modal
          aria-label="Навігація"
        >
          <nav className="flex flex-col gap-2">
            <Link
              href={homeNavLink.href}
              onClick={() => setOpen(false)}
              className="mobile-nav__link mobile-nav__link--home font-display mb-4 text-[10vw] leading-[1.05] text-[#fcf7f0]/35"
            >
              {homeNavLink.label}
            </Link>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="mobile-nav__link font-display text-[12vw] leading-[1.05] text-[#fcf7f0]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
