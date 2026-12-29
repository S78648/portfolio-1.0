"use client";

import { useEffect, useRef, type TouchEvent as ReactTouchEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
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
  const swipeStartYRef = useRef<number | null>(null);
  const currentBody = SOLAR_BODIES[activeChapterIdx] ?? SOLAR_BODIES[0];
  const prevBody =
    SOLAR_BODIES[
      (activeChapterIdx - 1 + SOLAR_BODIES.length) % SOLAR_BODIES.length
    ];
  const nextBody = SOLAR_BODIES[(activeChapterIdx + 1) % SOLAR_BODIES.length];

  useEffect(() => {
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [activeChapter]);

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

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "Escape" && panelOpen) {
        closePanelToOverview();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepChapter(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepChapter(-1);
      } else if (/^[0-7]$/.test(e.key)) {
        const target = SOLAR_BODIES[Number(e.key)];
        if (target) openPlanetPanel(target.id);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [panelOpen, closePanelToOverview, stepChapter, openPlanetPanel]);

  const onHeaderTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    swipeStartYRef.current = e.touches[0]?.clientY ?? null;
  };
  const onHeaderTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (swipeStartYRef.current === null) return;
    const endY = e.changedTouches[0]?.clientY ?? swipeStartYRef.current;
    if (endY - swipeStartYRef.current > 65) {
      closePanelToOverview();
    }
    swipeStartYRef.current = null;
  };

  return (
    <AnimatePresence>
      {panelOpen && (
        <>
          {/* Soft atmospheric top-to-bottom readability scrim (no box, lets the curved planet horizon shine unobstructed below) */}
          <motion.div
            key="solar-scrim"
            animate={{ opacity: 1 }}
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 top-0 bottom-0 z-30 bg-gradient-to-b from-black/80 via-black/50 to-transparent"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          />

          {/* Frameless Editorial Space Overlay suspended directly above the backlit planet horizon */}
          <motion.section
            key="solar-editorial-overlay"
            animate={{ opacity: 1, y: 0 }}
            aria-label={`${currentBody.planetName} — ${currentBody.label}`}
            className="fixed inset-x-0 top-14 md:top-20 bottom-[18dvh] md:bottom-[23dvh] z-40 flex flex-col items-center px-5 md:pl-40 md:pr-12 pointer-events-none"
            exit={{ opacity: 0, y: 18 }}
            initial={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-full max-w-[1060px] h-full flex flex-col pointer-events-auto">
              {/* Minimal Hairline Top Control Bar */}
              <div
                className="flex flex-col pb-3.5 border-b border-white/15 shrink-0"
                onTouchEnd={onHeaderTouchEnd}
                onTouchStart={onHeaderTouchStart}
              >
                <div
                  aria-hidden="true"
                  className="md:hidden mx-auto mb-3 w-10 h-1 rounded-full bg-white/30"
                />
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5 min-w-0 font-code-md text-[10px] md:text-[11px] uppercase tracking-[0.18em]">
                    <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                    <span className="text-white font-semibold shrink-0">
                      {currentBody.planetName}
                    </span>
                    <span className="text-neutral-500">·</span>
                    <span className="text-neutral-300 truncate">
                      {currentBody.index} / {currentBody.label}
                    </span>
                  </div>

                  <button
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/25 hover:bg-white hover:text-black font-code-md text-[10px] uppercase tracking-[0.14em] text-white transition-colors cursor-pointer shrink-0"
                    onClick={closePanelToOverview}
                    type="button"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Solar Map</span>
                  </button>
                </div>
              </div>

              {/* Open Scrollable Content — pure white/grey typography directly in space, soft bottom fade mask, no scrollbar */}
              <div
                className="flex-1 overflow-y-auto overscroll-contain no-scrollbar py-7 md:py-9 [mask-image:linear-gradient(to_bottom,transparent_0%,black_4%,black_88%,transparent_100%)]"
                ref={scrollBodyRef}
              >
                <motion.div
                  key={activeChapter}
                  animate={{ opacity: 1, y: 0 }}
                  className="drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)]"
                  initial={{ opacity: 0, y: 12 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  {renderPlanetContent(activeChapter)}
                </motion.div>
              </div>

              {/* Minimal Hairline Bottom Stepper */}
              <div className="flex items-center justify-between gap-3 pt-3.5 border-t border-white/15 shrink-0 font-code-md text-[10px] uppercase tracking-[0.16em]">
                <button
                  className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                  onClick={() => stepChapter(-1)}
                  type="button"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{prevBody.planetName}</span>
                </button>

                <span className="text-neutral-500 tabular-nums">
                  {currentBody.index} / 0{SOLAR_BODIES.length - 1}
                </span>

                <button
                  className="inline-flex items-center gap-1.5 text-white hover:text-neutral-300 transition-colors cursor-pointer"
                  onClick={() => stepChapter(1)}
                  type="button"
                >
                  <span>{nextBody.planetName}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.section>
        </>
      )}
    </AnimatePresence>
  );
}
