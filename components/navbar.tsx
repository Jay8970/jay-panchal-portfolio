"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { navItems } from "@/data/portfolio";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);

    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6 lg:px-8">
      <div
        className={`mx-auto max-w-7xl rounded-[28px] border transition-all duration-300 lg:rounded-full ${
          isScrolled
            ? "border-white/12 bg-slate-950/70 shadow-glow backdrop-blur-2xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href="#top" className="flex min-w-0 items-center gap-3">
            <div className="border-gradient relative my-[-6px] flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-[24px] bg-white/[0.08] p-1.5 shadow-glow sm:my-[-14px] sm:h-[88px] sm:w-[88px]">
              <div className="relative h-full w-full overflow-hidden rounded-[18px]">
                <Image
                  src="/projects/jay-profile.jpeg"
                  alt="Jay Panchal portrait"
                  fill
                  className="object-cover object-top"
                  sizes="88px"
                  priority
                />
              </div>
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-slate-200 sm:text-sm sm:tracking-[0.24em]">
                Jay Panchal
              </p>
              <p className="truncate text-[11px] text-slate-400 sm:text-xs">Frontend-focused full-stack developer</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-white/8 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/resume"
              className="ml-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:scale-[1.02] hover:bg-cyan"
            >
              Download Resume
            </Link>
          </nav>

          <button
            type="button"
            className="shrink-0 rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200 lg:hidden"
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setIsOpen((open) => !open)}
          >
            Menu
          </button>
        </div>

        {isOpen ? (
          <nav className="border-t border-white/10 px-4 pb-4 pt-3 lg:hidden">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-300 transition hover:bg-white/8 hover:text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/resume"
                className="mt-1 rounded-2xl bg-white px-4 py-3 text-center text-sm font-semibold text-slate-950"
                onClick={() => setIsOpen(false)}
              >
                Download Resume
              </Link>
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
