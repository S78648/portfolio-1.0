"use client";

import { useEffect, useRef, type TouchEvent as ReactTouchEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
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

  // Smooth 3D spatial tilt following cursor position
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(smoothX, [-1, 1], [-5.5, 5.5]);
  const rotateX = useTransform(smoothY, [-1, 1], [6, -2.5]);

  useEffect(() => {
    if (!panelOpen) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isTouch) {
      pointerX.set(0);
      pointerY.set(0);
      return;
    }

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerX.set(nx);
      pointerY.set(ny);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [panelOpen, pointerX, pointerY]);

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
        <div
          className="fixed inset-x-0 top-14 md:top-20 bottom-[21dvh] md:bottom-[26dvh] z-40 flex flex-col items-center justify-end pointer-events-none px-4 md:px-8"
          style={{ perspective: "1350px" }}
        >
          {/* Centered Floating Spatial 3D Card hovering directly above the planet */}
          <motion.section
            key="solar-3d-panel"
            animate={{ opacity: 1, y: 0, scale: 1 }}
            aria-label={`${currentBody.planetName} — ${currentBody.label}`}
            className="pointer-events-auto relative w-full max-w-[780px] max-h-full flex flex-col rounded-2xl border border-white/20 bg-black/45 backdrop-blur-md shadow-[0_32px_90px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.06)_inset] overflow-hidden"
            exit={{ opacity: 0, y: 26, scale: 0.94 }}
            initial={{ opacity: 0, y: 34, scale: 0.92 }}
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
              transformOrigin: "center bottom",
            }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Subtle top spatial rim highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent"
            />

            {/* Header with Mobile Grab Handle + Single Solar Map button */}
            <div
              className="flex flex-col px-5 md:px-8 pt-2.5 md:pt-4 pb-3.5 border-b border-white/12 shrink-0 bg-black/25"
              onTouchEnd={onHeaderTouchEnd}
              onTouchStart={onHeaderTouchStart}
            >
              <div
                aria-hidden="true"
                className="md:hidden mx-auto mb-2.5 w-10 h-1 rounded-full bg-white/30"
              />
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <div className="min-w-0">
                    <div className="font-code-md text-[10px] uppercase tracking-[0.18em] text-neutral-400 truncate">
                      {currentBody.index} · {currentBody.planetName} —{" "}
                      {currentBody.tagline}
                    </div>
                    <div className="font-display text-base md:text-lg font-semibold text-white leading-tight truncate">
                      {currentBody.label}
                    </div>
                  </div>
                </div>

                <button
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 bg-black/60 hover:bg-white hover:text-black font-code-md text-[10px] uppercase tracking-[0.14em] text-white transition-colors cursor-pointer shrink-0"
                  onClick={closePanelToOverview}
                  type="button"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Solar Map</span>
                </button>
              </div>
            </div>

            {/* Translucent Scrollable Body (scrollbar hidden) */}
            <div
              className="flex-1 overflow-y-auto overscroll-contain no-scrollbar px-5 md:px-8 py-6 bg-transparent"
              ref={scrollBodyRef}
            >
              <motion.div
                key={activeChapter}
                animate={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              >
                {renderPlanetContent(activeChapter)}
              </motion.div>
            </div>

            {/* Prev / Next Planet Navigation Footer */}
            <div className="flex items-center justify-between gap-3 px-5 md:px-8 py-3 border-t border-white/12 bg-black/25 shrink-0 font-code-md text-[10px] uppercase tracking-[0.14em]">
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

          {/* Subtle glowing vertical 3D tether stem anchoring the floating panel directly to the planet below */}
          <motion.div
            animate={{ opacity: 1, scaleY: 1 }}
            aria-hidden="true"
            className="flex flex-col items-center shrink-0 origin-top"
            exit={{ opacity: 0, scaleY: 0 }}
            initial={{ opacity: 0, scaleY: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <div className="w-px h-7 md:h-10 bg-gradient-to-b from-white/55 via-white/25 to-white/5" />
            <div className="w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
