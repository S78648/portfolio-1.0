"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { useScene } from "@/components/SceneContext";

function formatIST() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "IST";
  }
}

export function Header() {
  const {
    activeChapter,
    navigateToChapter,
    viewMode,
    setViewMode,
    interactMode,
    toggleInteractMode,
  } = useScene();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    setIstTime(formatIST());
    const interval = window.setInterval(() => setIstTime(formatIST()), 30000);
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#070a10]/80 backdrop-blur-xl border-b hairline"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="flex justify-between items-center w-full px-5 md:px-10 max-w-[1520px] mx-auto h-16 md:h-20">
        {/* Wordmark + Live IST Clock */}
        <div className="flex items-center gap-4 min-w-0">
          <a
            className="font-code-md text-code-md font-semibold text-on-surface tracking-wide flex items-center gap-1.5 group shrink-0"
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              navigateToChapter("hero");
            }}
          >
            <span className="text-primary">&gt;</span>
            <span className="group-hover:text-primary transition-colors">
              {PROFILE.wordmark}
            </span>
            <span className="w-1.5 h-3.5 bg-primary inline-block cursor-blink ml-0.5" />
          </a>

          <div className="hidden xl:flex items-center gap-2 font-code-md text-[11px] text-on-surface-variant border-l hairline pl-4">
            <span className="relative flex h-1.5 w-1.5">
              <span className="ping-slow absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
            </span>
            <span className="text-primary uppercase tracking-wider">
              {PROFILE.status}
            </span>
            {istTime && (
              <>
                <span className="opacity-30">/</span>
                <span className="tabular-nums">IN · {istTime} IST</span>
              </>
            )}
          </div>
        </div>

        {/* Minimal Navigation Links with Framer Motion active dot */}
        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeChapter === item.id;
            return (
              <a
                key={item.id}
                className={`relative font-code-md text-[11px] uppercase tracking-[0.14em] py-1 transition-colors ${
                  isActive
                    ? "text-primary"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToChapter(item.id);
                }}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    className="absolute -bottom-0.5 left-0 right-0 h-[1px] bg-primary"
                    layoutId="nav-active-line"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Orbit Ring vs Vertical Scroll toggle */}
          <div
            aria-label="Navigation mode"
            className="hidden sm:inline-flex items-center p-0.5 rounded-full border border-white/15 bg-white/[0.03] font-code-md text-[10px] uppercase tracking-wider"
            role="group"
          >
            <button
              className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                viewMode === "orbit"
                  ? "bg-primary text-[#070a10] font-semibold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
              onClick={() => setViewMode("orbit")}
              type="button"
            >
              Orbit
            </button>
            <button
              className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                viewMode === "scroll"
                  ? "bg-primary text-[#070a10] font-semibold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
              onClick={() => setViewMode("scroll")}
              type="button"
            >
              Scroll
            </button>
          </div>

          <button
            className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-code-md text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
              interactMode
                ? "border-primary bg-primary/15 text-primary"
                : "border-white/15 bg-white/[0.03] text-on-surface-variant hover:border-primary/50 hover:text-on-surface"
            }`}
            data-cursor="DRAG"
            onClick={toggleInteractMode}
            title="Toggle interactive 3D orbit mode"
            type="button"
          >
            <span className="material-symbols-outlined text-xs">
              3d_rotation
            </span>
            <span className="hidden xl:inline">{interactMode ? "Orbit On" : "3D Core"}</span>
          </button>

          <a
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary text-[#070a10] font-code-md text-[11px] font-semibold uppercase tracking-wider hover:bg-primary-fixed transition-colors active:scale-95"
            data-magnetic="true"
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            aria-label="Download Sumit Sirohi resume"
          >
            <span className="material-symbols-outlined text-sm">download</span>
            <span className="hidden sm:inline">Resume.pdf</span>
            <span className="sm:hidden">CV</span>
          </a>

          <button
            className="lg:hidden flex items-center justify-center p-2 rounded-full border border-white/15 bg-white/[0.03] text-on-surface hover:border-primary/50 transition-colors cursor-pointer"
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

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            animate={{ opacity: 1, y: 0 }}
            aria-label="Mobile navigation"
            className="lg:hidden border-t hairline bg-[#070a10]/95 backdrop-blur-xl px-5 py-6 space-y-2"
            exit={{ opacity: 0, y: -12 }}
            initial={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeChapter === item.id;
              return (
                <a
                  key={item.id}
                  className={`flex items-center justify-between px-3 py-2.5 border-b hairline font-display text-lg transition-colors ${
                    isActive
                      ? "text-primary"
                      : "text-on-surface-variant hover:text-on-surface"
                  }`}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    navigateToChapter(item.id);
                  }}
                >
                  <span>{item.label}</span>
                  <span className="font-code-md text-[11px] opacity-60">
                    0{idx}
                  </span>
                </a>
              );
            })}
            <div className="pt-3 flex items-center justify-between font-code-md text-xs text-on-surface-variant">
              <a
                className="text-secondary hover:underline"
                href={PROFILE.github}
                rel="noopener noreferrer"
                target="_blank"
                onClick={() => setMobileOpen(false)}
              >
                GitHub ↗
              </a>
              <button
                className="text-primary underline cursor-pointer"
                onClick={() => {
                  setViewMode(viewMode === "orbit" ? "scroll" : "orbit");
                  setMobileOpen(false);
                }}
                type="button"
              >
                Mode: {viewMode === "orbit" ? "Orbit → Scroll" : "Scroll → Orbit"}
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
