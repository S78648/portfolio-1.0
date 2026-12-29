"use client";

import { useEffect, useState } from "react";
import { Download, Pause, Play } from "lucide-react";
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
  const { closePanelToOverview, pauseOrbits, togglePauseOrbits } = useScene();
  const [istTime, setIstTime] = useState("");

  useEffect(() => {
    setIstTime(formatIST());
    const interval = window.setInterval(() => setIstTime(formatIST()), 30000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none">
      <div className="flex justify-between items-center w-full px-4 md:px-10 h-14 md:h-20">
        {/* Left: Wordmark + Live Status */}
        <div className="flex items-center gap-3 pointer-events-auto">
          <button
            className="font-code-md text-xs md:text-sm font-semibold text-white tracking-wide flex items-center gap-1.5 cursor-pointer px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/15 hover:border-white/50 transition-colors"
            onClick={closePanelToOverview}
            type="button"
          >
            <span className="text-neutral-400">&gt;</span>
            <span>{PROFILE.wordmark}</span>
            <span className="w-1.5 h-3 bg-white inline-block cursor-blink ml-0.5" />
          </button>

          <div className="hidden lg:flex items-center gap-2 font-code-md text-[10px] uppercase tracking-[0.14em] text-neutral-400 px-3.5 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/10">
            <span className="relative flex h-1.5 w-1.5">
              <span className="ping-slow absolute inline-flex h-full w-full rounded-full bg-white opacity-70" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
            </span>
            <span className="text-white">{PROFILE.status}</span>
            {istTime && (
              <>
                <span className="text-neutral-600">/</span>
                <span className="tabular-nums">IN · {istTime} IST</span>
              </>
            )}
          </div>
        </div>

        {/* Right: Orbit Control + Resume (single Solar Map lives inside the open drawer) */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <button
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/15 bg-black/80 backdrop-blur-md font-code-md text-[10px] uppercase tracking-wider text-neutral-300 hover:border-white/50 hover:text-white transition-colors cursor-pointer"
            onClick={togglePauseOrbits}
            title={pauseOrbits ? "Resume planet orbits" : "Pause planet orbits"}
            type="button"
          >
            {pauseOrbits ? (
              <Play className="w-3.5 h-3.5" />
            ) : (
              <Pause className="w-3.5 h-3.5" />
            )}
            <span className="hidden sm:inline">
              {pauseOrbits ? "Resume" : "Orbits"}
            </span>
          </button>

          <a
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-black font-code-md text-[11px] font-semibold uppercase tracking-wider hover:bg-neutral-200 transition-colors active:scale-95"
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            aria-label="Download Sumit Sirohi resume"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Resume.pdf</span>
            <span className="sm:hidden">CV</span>
          </a>
        </div>
      </div>
    </header>
  );
}
