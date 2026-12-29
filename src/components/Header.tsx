"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";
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
    panelOpen,
    closePanelToOverview,
    pauseOrbits,
    togglePauseOrbits,
  } = useScene();
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    setIstTime(formatIST());
    const interval = window.setInterval(() => setIstTime(formatIST()), 30000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
      <div className="flex justify-between items-center w-full px-5 md:px-10 h-16 md:h-20">
        {/* Left: Wordmark + Live IST Clock */}
        <div className="flex items-center gap-4 pointer-events-auto">
          <button
            className="font-code-md text-xs md:text-sm font-semibold text-on-surface tracking-wide flex items-center gap-1.5 group cursor-pointer px-3 py-1.5 rounded-full bg-[#02050c]/60 backdrop-blur-md border border-white/10 hover:border-primary/40 transition-colors"
            onClick={closePanelToOverview}
            type="button"
          >
            <span className="text-primary">&gt;</span>
            <span className="group-hover:text-primary transition-colors">
              {PROFILE.wordmark}
            </span>
            <span className="w-1.5 h-3 bg-primary inline-block cursor-blink ml-0.5" />
          </button>

          <div className="hidden lg:flex items-center gap-2 font-code-md text-[10px] uppercase tracking-[0.14em] text-on-surface-variant px-3 py-1.5 rounded-full bg-[#02050c]/55 backdrop-blur-md border border-white/10">
            <span className="relative flex h-1.5 w-1.5">
              <span className="ping-slow absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
            </span>
            <span className="text-primary">{PROFILE.status}</span>
            {istTime && (
              <>
                <span className="opacity-30">/</span>
                <span className="tabular-nums">IN · {istTime} IST</span>
              </>
            )}
          </div>
        </div>

        {/* Right: Space Controls + Resume */}
        <div className="flex items-center gap-2 pointer-events-auto">
          {panelOpen && (
            <button
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-[#02050c]/70 backdrop-blur-md font-code-md text-[10px] uppercase tracking-wider text-on-surface hover:border-primary/50 hover:text-primary transition-colors cursor-pointer"
              onClick={closePanelToOverview}
              type="button"
            >
              <span className="material-symbols-outlined text-xs">public</span>
              <span>Solar Map</span>
            </button>
          )}

          <button
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-[#02050c]/70 backdrop-blur-md font-code-md text-[10px] uppercase tracking-wider text-on-surface-variant hover:border-primary/50 hover:text-on-surface transition-colors cursor-pointer"
            onClick={togglePauseOrbits}
            title={pauseOrbits ? "Resume planet orbits" : "Pause planet orbits"}
            type="button"
          >
            <span className="material-symbols-outlined text-xs">
              {pauseOrbits ? "play_arrow" : "pause"}
            </span>
            <span className="hidden sm:inline">
              {pauseOrbits ? "Resume" : "Orbits"}
            </span>
          </button>

          <a
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary text-[#02050c] font-code-md text-[11px] font-semibold uppercase tracking-wider hover:bg-primary-fixed transition-colors active:scale-95"
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            aria-label="Download Sumit Sirohi resume"
          >
            <span className="material-symbols-outlined text-sm">download</span>
            <span className="hidden sm:inline">Resume.pdf</span>
            <span className="sm:hidden">CV</span>
          </a>
        </div>
      </div>
    </header>
  );
}
