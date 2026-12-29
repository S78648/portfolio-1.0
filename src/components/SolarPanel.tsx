"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SOLAR_BODIES, type CelestialId } from "@/data/portfolio";
import { useScene } from "@/components/SceneContext";
import { HeroSection } from "@/components/HeroSection";
import { PhilosophySection } from "@/components/PhilosophySection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SystemDesignSection } from "@/components/SystemDesignSection";
import { TechStackSection } from "@/components/TechStackSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

function renderPlanetContent(id: CelestialId) {
  switch (id) {
    case "hero":
      return <HeroSection />;
    case "approach":
      return <PhilosophySection />;
    case "experience":
      return <ExperienceSection />;
    case "projects":
      return <ProjectsSection />;
    case "system-design":
      return <SystemDesignSection />;
    case "tech-stack":
      return <TechStackSection />;
    case "credentials":
      return <CredentialsSection />;
    case "contact":
      return (
        <>
          <ContactSection />
          <Footer />
        </>
      );
  }
}

export function SolarPanel() {
  const {
    activeChapter,
    activeChapterIdx,
    panelOpen,
    openPlanetPanel,
    closePanelToOverview,
    stepChapter,
  } = useScene();

  const scrollBodyRef = useRef<HTMLDivElement>(null);
  const currentBody = SOLAR_BODIES[activeChapterIdx] ?? SOLAR_BODIES[0];
  const prevBody =
    SOLAR_BODIES[
      (activeChapterIdx - 1 + SOLAR_BODIES.length) % SOLAR_BODIES.length
    ];
  const nextBody = SOLAR_BODIES[(activeChapterIdx + 1) % SOLAR_BODIES.length];

  // Reset inner panel scroll position when switching planets
  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [activeChapter]);

  // Deep link support (#earth, #projects, #sun, #saturn, etc.)
  useEffect(() => {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    if (!hash || hash === "sun") return;
    const match = SOLAR_BODIES.find(
      (b) => b.id === hash || b.planetName.toLowerCase() === hash
    );
    if (match) {
      openPlanetPanel(match.id);
    }
  }, [openPlanetPanel]);

  // Keyboard navigation: Escape closes to solar overview, arrows step planets
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "Escape" && panelOpen) {
        closePanelToOverview();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepChapter(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepChapter(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [panelOpen, closePanelToOverview, stepChapter]);

  return (
    <AnimatePresence>
      {panelOpen && (
        <motion.section
          key="solar-drawer"
          animate={{ opacity: 1, x: 0 }}
          aria-label={`${currentBody.planetName} — ${currentBody.label}`}
          className="fixed inset-x-0 bottom-0 top-16 md:top-20 md:left-auto md:w-[min(740px,62vw)] lg:w-[min(860px,58vw)] z-30 flex flex-col bg-[#040711]/86 backdrop-blur-2xl border-t md:border-t-0 md:border-l border-white/15 shadow-[-24px_0_80px_rgba(0,0,0,0.75)]"
          exit={{ opacity: 0, x: 48 }}
          initial={{ opacity: 0, x: 56 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Sticky Planet Drawer Top Bar */}
          <div className="flex items-center justify-between gap-3 px-5 md:px-8 py-4 border-b hairline shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{
                  backgroundColor: currentBody.accentHex,
                  boxShadow: `0 0 14px ${currentBody.accentHex}`,
                }}
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-code-md text-[10px] uppercase tracking-[0.16em]">
                  <span style={{ color: currentBody.accentHex }}>
                    {currentBody.planetName} · {currentBody.index}
                  </span>
                  <span className="text-white/25">/</span>
                  <span className="text-on-surface-variant truncate">
                    {currentBody.tagline}
                  </span>
                </div>
                <div className="font-display text-base md:text-lg font-bold text-on-surface leading-tight truncate">
                  {currentBody.label}
                </div>
              </div>
            </div>

            <button
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-primary/50 hover:text-primary font-code-md text-[11px] uppercase tracking-wider text-on-surface-variant transition-colors cursor-pointer shrink-0"
              onClick={closePanelToOverview}
              type="button"
            >
              <span className="material-symbols-outlined text-sm">
                close_fullscreen
              </span>
              <span className="hidden sm:inline">Solar Map</span>
            </button>
          </div>

          {/* Scrollable Planet Content Area (internal scroll only) */}
          <div
            className="flex-1 overflow-y-auto overscroll-contain px-5 md:px-8 pb-24"
            ref={scrollBodyRef}
          >
            <motion.div
              key={activeChapter}
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderPlanetContent(activeChapter)}
            </motion.div>
          </div>

          {/* Sticky Prev / Next Planet Footer */}
          <div className="flex items-center justify-between gap-3 px-5 md:px-8 py-3 border-t hairline bg-[#02050c]/90 shrink-0 font-code-md text-[11px] uppercase tracking-wider mb-14 md:mb-0">
            <button
              className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
              onClick={() => stepChapter(-1)}
              type="button"
            >
              <span className="material-symbols-outlined text-sm">west</span>
              <span className="hidden sm:inline">{prevBody.planetName}</span>
              <span className="text-white/40">· {prevBody.shortLabel}</span>
            </button>

            <span className="text-[10px] text-on-surface-variant/65">
              {currentBody.index} / 0{SOLAR_BODIES.length - 1}
            </span>

            <button
              className="inline-flex items-center gap-1.5 text-on-surface hover:text-primary transition-colors cursor-pointer"
              onClick={() => stepChapter(1)}
              type="button"
            >
              <span className="hidden sm:inline">{nextBody.planetName}</span>
              <span className="text-white/50">· {nextBody.shortLabel}</span>
              <span className="material-symbols-outlined text-sm">east</span>
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
