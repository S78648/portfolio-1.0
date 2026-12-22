"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "hero", label: "Overview" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "system-design", label: "Architecture" },
  { id: "tech-stack", label: "Skills" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
] as const;

export function Header() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 w-full z-50 bg-surface/90 dark:bg-surface/90 backdrop-blur-md border-b border-outline-variant/30 dark:border-outline-variant/30 transition-all duration-200">
      <div className="flex justify-between items-center w-full px-4 md:px-space-xl max-w-[1360px] mx-auto h-16">
        {/* Brand & CLI Indicator */}
        <div className="flex items-center gap-space-md min-w-0">
          <a
            className="text-code-lg font-code-lg font-semibold text-primary dark:text-primary tracking-wide flex items-center gap-space-xs group truncate"
            href="#hero"
          >
            <span className="text-on-surface-variant font-code-md">&gt;</span>
            <span className="group-hover:text-primary-fixed transition-colors truncate">
              sumit.sirohi
            </span>
            <span className="w-2 h-4 bg-primary inline-block cursor-blink ml-0.5 shrink-0"></span>
          </a>
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/25 relative shrink-0">
            <span className="relative flex h-2 w-2">
              <span className="ping-slow absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-label-sm font-label-sm text-primary uppercase">
              Open to Roles
            </span>
          </div>
        </div>

        {/* Desktop Navigation Links with Scroll Spy */}
        <nav
          className="hidden lg:flex items-center gap-5"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                className={
                  isActive
                    ? "nav-link text-primary font-label-md text-label-md border-b-2 border-primary pb-1 transition-all duration-150"
                    : "nav-link text-on-surface-variant font-label-md text-label-md hover:text-on-surface hover:border-b-2 hover:border-outline-variant/50 pb-1 transition-all duration-150"
                }
                href={`#${item.id}`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Trailing Actions */}
        <div className="flex items-center gap-space-sm shrink-0">
          <a
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded border border-outline-variant/40 bg-surface-container-low hover:border-secondary hover:bg-surface-container text-secondary font-code-md text-code-md transition-all duration-200 active:scale-95"
            href="https://github.com/S78648"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="material-symbols-outlined text-sm">code</span>
            <span>GitHub</span>
          </a>
          <a
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded bg-primary-container text-on-primary-container font-label-md text-label-md font-semibold hover:bg-primary hover:shadow-[0_0_15px_rgba(78,222,163,0.3)] transition-all duration-200 shadow-sm active:scale-95"
            data-magnetic="true"
            href="/Sumit_Oct_2026_Resume_Latest.pdf"
            download="Sumit_Sirohi_Resume.pdf"
            aria-label="Download Sumit Sirohi resume"
          >
            <span className="material-symbols-outlined text-sm">download</span>
            <span>Resume.pdf</span>
          </a>
          <button
            className="lg:hidden flex items-center justify-center p-2 rounded border border-outline-variant/40 bg-surface-container-low text-on-surface hover:border-primary/50 transition-colors cursor-pointer"
            onClick={() => setMobileOpen((prev) => !prev)}
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <span className="material-symbols-outlined text-base">
              {mobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="lg:hidden border-t border-outline-variant/30 bg-surface/95 backdrop-blur-md px-4 py-4 space-y-2"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                className={`block px-3 py-2 rounded font-label-md text-label-md transition-colors ${
                  isActive
                    ? "bg-primary/10 text-primary border border-primary/25"
                    : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                }`}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            );
          })}
          <a
            className="block px-3 py-2 rounded font-label-md text-label-md text-secondary hover:bg-surface-container transition-colors"
            href="https://github.com/S78648"
            rel="noopener noreferrer"
            target="_blank"
            onClick={() => setMobileOpen(false)}
          >
            GitHub ↗
          </a>
        </nav>
      )}
    </header>
  );
}
