"use client";

import { AnimatePresence, motion } from "framer-motion";
import { PROFILE, SOLAR_BODIES } from "@/data/portfolio";
import { useScene } from "@/components/SceneContext";
import { usePortfolio } from "@/components/PortfolioContext";

export function SolarHud() {
  const {
    activeChapter,
    panelOpen,
    hoveredBody,
    openPlanetPanel,
    setHoveredBody,
  } = useScene();
  const { copyToClipboard } = usePortfolio();

  const hoveredConfig = hoveredBody
    ? SOLAR_BODIES.find((b) => b.id === hoveredBody)
    : null;

  return (
    <>
      {/* Overview Hero Identity Overlay (Sun at Center-Stage, Zero Page Scroll) */}
      <AnimatePresence>
        {!panelOpen && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="fixed left-5 right-5 md:right-auto md:left-10 top-20 md:top-24 z-20 md:max-w-[410px] pointer-events-none space-y-4"
            exit={{ opacity: 0, y: -12 }}
            initial={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#02050c]/60 backdrop-blur-md border border-white/15 font-code-md text-[10px] uppercase tracking-[0.16em] text-amber-300">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 pulse-dot" />
              <span>Solar System Portfolio · Click Sun or Any Planet</span>
            </div>

            <div className="space-y-1.5">
              <h1 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-on-surface text-[clamp(2.5rem,5.4vw,4.6rem)] drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)]">
                Sumit <span className="text-stroke-subtle">Sirohi</span>
              </h1>
              <p className="font-display text-sm md:text-base text-primary tracking-[-0.01em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
                {PROFILE.headlineRole}
              </p>
            </div>

            <p className="hidden sm:block text-body-sm text-on-surface-variant/95 leading-relaxed max-w-sm drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]">
              ~3 years building scalable REST APIs, real-time messaging systems,
              and AI-powered full-stack platforms. Technical Lead at{" "}
              <strong className="text-on-surface">Stratisca</strong>.
            </p>

            {/* Primary Actions on the Sun / Overview */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1 pointer-events-auto">
              <a
                className="px-4 py-2 rounded-full bg-primary text-[#02050c] font-code-md text-[11px] font-semibold uppercase tracking-wider hover:bg-primary-fixed transition-all flex items-center gap-1.5 active:scale-95 shadow-[0_0_24px_rgba(78,222,163,0.3)]"
                href={PROFILE.resumePath}
                download={PROFILE.resumeFilename}
              >
                <span className="material-symbols-outlined text-sm">
                  download
                </span>
                Resume.pdf
              </a>
              <button
                className="px-4 py-2 rounded-full bg-[#02050c]/70 backdrop-blur-md border border-cyan-400/40 text-secondary font-code-md text-[11px] uppercase tracking-wider hover:bg-secondary/15 transition-colors cursor-pointer flex items-center gap-1.5"
                onClick={() => openPlanetPanel("projects")}
                type="button"
              >
                <span className="w-2 h-2 rounded-full bg-secondary" />
                Earth · Projects
              </button>
              <button
                className="px-3.5 py-2 rounded-full bg-[#02050c]/65 backdrop-blur-md border border-white/15 text-on-surface-variant hover:text-primary hover:border-primary/40 font-code-md text-[11px] transition-colors cursor-pointer flex items-center gap-1"
                onClick={() =>
                  copyToClipboard(PROFILE.email, "Email copied to clipboard!")
                }
                title="Copy email"
                type="button"
              >
                <span className="material-symbols-outlined text-sm">
                  content_copy
                </span>
                <span className="hidden md:inline">Email</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Live Planet Hover Telemetry Badge (top-right in overview) */}
      <AnimatePresence>
        {!panelOpen && hoveredConfig && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="hidden md:flex fixed right-10 top-24 z-20 flex-col items-end text-right pointer-events-none px-4 py-2.5 rounded-xl bg-[#02050c]/75 backdrop-blur-md border border-white/15"
            exit={{ opacity: 0, y: -6 }}
            initial={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18 }}
          >
            <span
              className="font-code-md text-[10px] uppercase tracking-[0.16em]"
              style={{ color: hoveredConfig.accentHex }}
            >
              {hoveredConfig.planetName} · {hoveredConfig.index}
            </span>
            <span className="font-display text-lg font-bold text-on-surface leading-tight">
              {hoveredConfig.label}
            </span>
            <span className="font-code-md text-[11px] text-on-surface-variant">
              {hoveredConfig.tagline}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Bottom Helper Hint (overview desktop) */}
      {!panelOpen && (
        <div className="hidden lg:flex fixed bottom-20 left-1/2 -translate-x-1/2 z-20 items-center gap-3 font-code-md text-[10px] uppercase tracking-[0.16em] text-on-surface-variant/75 pointer-events-none">
          <span>Drag to Orbit</span>
          <span className="opacity-30">•</span>
          <span>Scroll Wheel to Zoom</span>
          <span className="opacity-30">•</span>
          <span>Click Sun or Any Planet</span>
        </div>
      )}

      {/* Bottom Cosmic Planet Dock (1-Click Jump to Sun + 7 Planets) */}
      <nav
        aria-label="Solar system planets navigation"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-20px)] flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#02050c]/82 backdrop-blur-xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.85)] overflow-x-auto no-scrollbar"
      >
        {SOLAR_BODIES.map((body) => {
          const isActive = panelOpen && activeChapter === body.id;
          const isSunOverview = !panelOpen && body.id === "hero";
          const highlighted = isActive || isSunOverview;
          return (
            <button
              key={body.id}
              aria-current={highlighted ? "true" : undefined}
              className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full font-code-md text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                highlighted
                  ? "bg-white/12 text-on-surface border border-white/25"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-white/[0.05] border border-transparent"
              }`}
              onClick={() => openPlanetPanel(body.id)}
              onMouseEnter={() => setHoveredBody(body.id)}
              onMouseLeave={() => setHoveredBody(null)}
              title={`${body.planetName} — ${body.label} (${body.tagline})`}
              type="button"
            >
              <span
                className={`rounded-full shrink-0 ${
                  body.kind === "sun" ? "w-2.5 h-2.5" : "w-2 h-2"
                }`}
                style={{
                  backgroundColor: body.accentHex,
                  boxShadow: highlighted ? `0 0 10px ${body.accentHex}` : undefined,
                }}
              />
              <span className="font-semibold">{body.planetName}</span>
              <span className="hidden md:inline opacity-65">· {body.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
