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

  // Keyboard navigation: Esc closes, Arrows step, 0–7 jump directly to Sun–Neptune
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
        <motion.section
          key="solar-drawer"
          animate={{ opacity: 1, x: 0 }}
          aria-label={`${currentBody.planetName} — ${currentBody.label}`}
          className="fixed inset-x-0 bottom-0 top-[38dvh] md:top-0 md:left-auto md:w-[min(720px,56vw)] lg:w-[min(780px,52vw)] z-50 flex flex-col bg-black/45 backdrop-blur-md border-t md:border-t-0 md:border-l border-white/15 rounded-t-2xl md:rounded-none shadow-[-24px_0_80px_rgba(0,0,0,0.65)]"
          exit={{ opacity: 0, x: 40 }}
          initial={{ opacity: 0, x: 48 }}
          transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Header with Mobile Grab Handle + Swipe-Down to Close */}
          <div
            className="flex flex-col px-6 md:px-9 pt-2.5 md:pt-5 pb-4 md:pb-5 border-b border-white/12 shrink-0 bg-black/25"
            onTouchEnd={onHeaderTouchEnd}
            onTouchStart={onHeaderTouchStart}
          >
            <div
              aria-hidden="true"
              className="md:hidden mx-auto mb-3 w-10 h-1 rounded-full bg-white/30"
            />
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0" />
                <div className="min-w-0">
                  <div className="font-code-md text-[10px] uppercase tracking-[0.18em] text-neutral-400 truncate">
                    {currentBody.index} · {currentBody.planetName} —{" "}
                    {currentBody.tagline}
                  </div>
                  <div className="font-display text-lg font-semibold text-white leading-tight truncate mt-0.5">
                    {currentBody.label}
                  </div>
                </div>
              </div>

              <button
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/20 bg-neutral-950/80 hover:bg-white hover:text-black font-code-md text-[10px] uppercase tracking-[0.14em] text-white transition-colors cursor-pointer shrink-0"
                onClick={closePanelToOverview}
                type="button"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Solar Map</span>
              </button>
            </div>
          </div>

          {/* Translucent Black Internal Content Scroller (scrollbar hidden) */}
          <div
            className="flex-1 overflow-y-auto overscroll-contain no-scrollbar px-5 md:px-9 py-6 md:py-8 bg-transparent"
            ref={scrollBodyRef}
          >
            <motion.div
              key={activeChapter}
              animate={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderPlanetContent(activeChapter)}
            </motion.div>
          </div>

          {/* Minimal Prev / Next Footer */}
          <div className="flex items-center justify-between gap-3 px-5 md:px-9 py-3 border-t border-white/12 bg-black/25 shrink-0 font-code-md text-[10px] uppercase tracking-[0.14em] mb-[60px] md:mb-0">
            <button
              className="inline-flex items-center gap-1.5 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              onClick={() => stepChapter(-1)}
              type="button"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{prevBody.planetName}</span>
              <span className="hidden sm:inline text-neutral-600">
                · {prevBody.shortLabel}
              </span>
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
              <span className="hidden sm:inline text-neutral-500">
                · {nextBody.shortLabel}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
