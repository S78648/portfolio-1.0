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
      {/* Minimal Monochrome Overview Identity Block */}
      <AnimatePresence>
        {!panelOpen && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="fixed left-4 right-4 md:right-auto md:left-10 top-16 md:top-24 z-20 md:max-w-[390px] pointer-events-none space-y-2.5 md:space-y-4"
            exit={{ opacity: 0, y: -12 }}
            initial={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hidden sm:inline-flex items-center gap-2 font-code-md text-[10px] uppercase tracking-[0.18em] text-neutral-400">
              <span className="w-1.5 h-1.5 rounded-full bg-white pulse-dot" />
              <span>Select Sun or Any Planet</span>
            </div>

            <div className="space-y-1">
              <h1 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.88] text-white text-[clamp(2rem,8.5vw,4.5rem)]">
                Sumit{" "}
                <span className="md:hidden text-stroke-subtle">Sirohi</span>
                <br className="hidden md:block" />
                <span className="hidden md:inline text-stroke-subtle">Sirohi</span>
              </h1>
              <p className="font-code-md text-[10px] md:text-[11px] uppercase tracking-[0.12em] text-neutral-300 pt-0.5">
                {PROFILE.headlineRole}
              </p>
            </div>

            <p className="hidden md:block text-sm text-neutral-400 leading-relaxed max-w-xs">
              ~3 years building scalable REST APIs, real-time messaging systems,
              and AI-powered full-stack platforms. Technical Lead at{" "}
              <strong className="text-white font-medium">Stratisca</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-0.5 pointer-events-auto">
              <button
                className="px-3.5 py-1.5 md:px-4 md:py-2 rounded-full bg-white text-black font-code-md text-[10px] md:text-[11px] font-semibold uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer"
                onClick={() => openPlanetPanel("projects")}
                type="button"
              >
                Earth · Projects
              </button>
              <button
                className="px-3.5 py-1.5 md:px-4 md:py-2 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-white hover:border-white font-code-md text-[10px] md:text-[11px] uppercase tracking-wider transition-colors cursor-pointer"
                onClick={() => openPlanetPanel("hero")}
                type="button"
              >
                Sun · About
              </button>
              <button
                className="px-2.5 py-1.5 md:px-3.5 md:py-2 rounded-full bg-black/80 backdrop-blur-md border border-white/15 text-neutral-300 hover:text-white hover:border-white/50 font-code-md text-[10px] md:text-[11px] transition-colors cursor-pointer flex items-center gap-1"
                onClick={() =>
                  copyToClipboard(PROFILE.email, "Email copied to clipboard!")
                }
                title="Copy email"
                type="button"
              >
                <span className="material-symbols-outlined text-sm">
                  content_copy
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Monochrome Hover Telemetry Card (top-right in overview) */}
      <AnimatePresence>
        {!panelOpen && hoveredConfig && (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="hidden md:flex fixed right-10 top-24 z-20 flex-col items-end text-right pointer-events-none px-4 py-2.5 rounded-xl bg-black/85 backdrop-blur-md border border-white/15"
            exit={{ opacity: 0, y: -6 }}
            initial={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.16 }}
          >
            <span className="font-code-md text-[10px] uppercase tracking-[0.16em] text-neutral-400">
              {hoveredConfig.planetName} · {hoveredConfig.index}
            </span>
            <span className="font-display text-lg font-semibold text-white leading-tight">
              {hoveredConfig.label}
            </span>
            <span className="font-code-md text-[11px] text-neutral-400">
              {hoveredConfig.tagline}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle Bottom Helper Hint */}
      {!panelOpen && (
        <div className="hidden lg:flex fixed bottom-[70px] left-1/2 -translate-x-1/2 z-20 items-center gap-3 font-code-md text-[10px] uppercase tracking-[0.18em] text-neutral-500 pointer-events-none">
          <span>Drag to Orbit</span>
          <span>/</span>
          <span>Wheel to Zoom</span>
          <span>/</span>
          <span>Click Planet</span>
        </div>
      )}

      {/* Planet Dock: Centered horizontally on overview, shrinks to compact left-side vertical rail when a page drawer is open */}
      <nav
        aria-label="Solar system planets navigation"
        className={`fixed z-[55] flex items-center bg-black/90 backdrop-blur-xl border border-white/15 shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] no-scrollbar ${
          panelOpen
            ? "bottom-3 left-1/2 -translate-x-1/2 max-w-[calc(100vw-20px)] overflow-x-auto gap-1 px-2 py-1.5 rounded-full md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-5 md:translate-x-0 md:flex-col md:items-stretch md:gap-0.5 md:p-1.5 md:rounded-2xl md:max-w-none md:overflow-visible"
            : "bottom-4 left-1/2 -translate-x-1/2 max-w-[calc(100vw-20px)] overflow-x-auto gap-1 px-2 py-1.5 rounded-full"
        }`}
      >
        {SOLAR_BODIES.map((body) => {
          const isActive = panelOpen && activeChapter === body.id;
          const isSunOverview = !panelOpen && body.id === "hero";
          const highlighted = isActive || isSunOverview;
          return (
            <button
              key={body.id}
              aria-current={highlighted ? "true" : undefined}
              className={`shrink-0 flex items-center gap-1.5 rounded-full font-code-md text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                panelOpen
                  ? "px-2.5 py-1.5 md:px-2.5 md:py-1.5 md:rounded-xl md:justify-start"
                  : "px-3 py-1.5"
              } ${
                highlighted
                  ? "bg-white text-black font-semibold"
                  : "text-neutral-400 hover:text-white hover:bg-white/[0.06]"
              }`}
              onClick={() => openPlanetPanel(body.id)}
              onMouseEnter={() => setHoveredBody(body.id)}
              onMouseLeave={() => setHoveredBody(null)}
              title={`${body.planetName} — ${body.label}`}
              type="button"
            >
              <span
                className={`rounded-full shrink-0 ${
                  body.kind === "sun" ? "w-2 h-2" : "w-1.5 h-1.5"
                } ${highlighted ? "bg-black" : "bg-neutral-500"}`}
              />
              <span className={panelOpen ? "md:text-[9px]" : ""}>
                {body.planetName}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
