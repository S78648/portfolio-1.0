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

  // Smooth 3D box perspective tilt (resting angle makes the 3D box depth unmistakable even before moving the mouse!)
  const pointerX = useMotionValue(-0.35);
  const pointerY = useMotionValue(-0.2);
  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 20 });
  const rotateY = useTransform(smoothX, [-1, 1], [-10, 10]);
  const rotateX = useTransform(smoothY, [-1, 1], [6.5, -4.5]);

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
          className="fixed inset-x-0 top-14 md:top-20 bottom-[16dvh] md:bottom-[24dvh] z-40 flex items-center justify-center pointer-events-none px-4 md:px-10"
          style={{ perspective: "1400px" }}
        >
          {/* Floating Holographic Glass Frame Wrapper with delicate orbiting wireframe arcs */}
          <motion.div
            key="solar-holo-wrapper"
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="relative w-full max-w-[820px] max-h-full flex flex-col items-center pointer-events-auto"
            exit={{ opacity: 0, y: 24, scale: 0.94 }}
            initial={{ opacity: 0, y: 36, scale: 0.92 }}
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Delicate orbital arcs & tiny glowing satellite nodes wrapping around the floating card */}
            <svg
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -inset-x-24 -inset-y-12 w-[calc(100%+12rem)] h-[calc(100%+6rem)] opacity-75"
              fill="none"
              viewBox="0 0 1000 560"
              preserveAspectRatio="xMidYMid meet"
            >
              <ellipse
                cx="500"
                cy="290"
                rx="465"
                ry="165"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="0.9"
                strokeDasharray="3 6"
                transform="rotate(-11 500 290)"
              />
              <ellipse
                cx="500"
                cy="285"
                rx="430"
                ry="120"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="0.8"
                transform="rotate(9 500 285)"
              />
              {/* Glowing node dots sitting on the orbital arcs */}
              <circle cx="88" cy="316" r="3.5" fill="#ffffff" opacity="0.85" />
              <circle cx="88" cy="316" r="9" fill="#ffffff" opacity="0.16" />
              <circle cx="916" cy="242" r="4" fill="#ffffff" opacity="0.9" />
              <circle cx="916" cy="242" r="11" fill="#ffffff" opacity="0.18" />
              <circle cx="672" cy="126" r="2.6" fill="#d4d4d4" opacity="0.8" />
              <circle cx="290" cy="442" r="2.6" fill="#d4d4d4" opacity="0.7" />
              <circle cx="842" cy="378" r="2.2" fill="#ffffff" opacity="0.6" />
            </svg>

            {/* Atmospheric Horizon Backlight Bloom rising behind the bottom edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 w-[78%] h-24 rounded-full bg-white/[0.14] blur-3xl"
            />
            {/* Top-center subtle optical edge flare */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-[45%] h-4 rounded-full bg-white/30 blur-xl"
            />

            {/* Pure Translucent 3D Extruded Glass Box (true front/back/side faces in preserve-3d space) */}
            <div
              className="relative w-full max-h-[calc(100dvh-26dvh-6rem)] md:max-h-[calc(100dvh-24dvh-6.5rem)]"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Back Glass Face (28px deeper along Z-axis) */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute inset-0 rounded-2xl border border-white/20 bg-white/[0.03]"
                style={{
                  transform: "translateZ(-28px)",
                  boxShadow: "0 36px 90px rgba(0,0,0,0.85)",
                }}
              />
              {/* Mid Parallax Wireframe Layer */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute inset-0 rounded-2xl border border-white/10"
                style={{ transform: "translateZ(-14px)" }}
              />
              {/* Top Extruded Glass Wall */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute inset-x-3 top-0 h-[28px] origin-top border-x border-t border-white/25 bg-gradient-to-b from-white/[0.16] to-white/[0.03]"
                style={{ transform: "rotateX(-90deg)" }}
              />
              {/* Bottom Extruded Glass Wall */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute inset-x-3 bottom-0 h-[28px] origin-bottom border-x border-b border-white/20 bg-gradient-to-t from-white/[0.18] to-white/[0.04]"
                style={{ transform: "rotateX(90deg)" }}
              />
              {/* Left Extruded Glass Wall */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute inset-y-3 left-0 w-[28px] origin-left border-y border-l border-white/25 bg-gradient-to-r from-white/[0.18] to-white/[0.03]"
                style={{ transform: "rotateY(90deg)" }}
              />
              {/* Right Extruded Glass Wall */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute inset-y-3 right-0 w-[28px] origin-right border-y border-r border-white/25 bg-gradient-to-l from-white/[0.18] to-white/[0.03]"
                style={{ transform: "rotateY(-90deg)" }}
              />

              {/* Front Holographic Glass Face */}
              <section
                aria-label={`${currentBody.planetName} — ${currentBody.label}`}
                className="relative w-full max-h-[calc(100dvh-26dvh-6rem)] md:max-h-[calc(100dvh-24dvh-6.5rem)] flex flex-col rounded-2xl border border-white/30 bg-black/30 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.72),0_0_40px_rgba(255,255,255,0.06),inset_0_1px_0_rgba(255,255,255,0.45),inset_0_-1px_0_rgba(255,255,255,0.22),inset_1px_0_0_rgba(255,255,255,0.18),inset_-1px_0_0_rgba(255,255,255,0.18)] overflow-hidden"
                style={{ transform: "translateZ(0px)" }}
              >
              {/* Razor-thin glowing top & bottom specular lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-16 bottom-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
              />

              {/* Header with Mobile Grab Handle + Single Solar Map button */}
              <div
                className="flex flex-col px-5 md:px-8 pt-2.5 md:pt-4 pb-3 border-b border-white/15 shrink-0 bg-white/[0.02]"
                onTouchEnd={onHeaderTouchEnd}
                onTouchStart={onHeaderTouchStart}
              >
                <div
                  aria-hidden="true"
                  className="md:hidden mx-auto mb-2.5 w-10 h-1 rounded-full bg-white/35"
                />
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.9)] shrink-0" />
                    <div className="min-w-0">
                      <div className="font-code-md text-[10px] uppercase tracking-[0.18em] text-neutral-300/90 truncate">
                        {currentBody.index} · {currentBody.planetName} —{" "}
                        {currentBody.tagline}
                      </div>
                      <div className="font-display text-base md:text-lg font-semibold text-white leading-tight truncate">
                        {currentBody.label}
                      </div>
                    </div>
                  </div>

                  <button
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/25 bg-black/35 hover:bg-white hover:text-black font-code-md text-[10px] uppercase tracking-[0.14em] text-white transition-colors cursor-pointer shrink-0 backdrop-blur-md"
                    onClick={closePanelToOverview}
                    type="button"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Solar Map</span>
                  </button>
                </div>
              </div>

              {/* Crystal-Clear Scrollable Content (scrollbar completely hidden) */}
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

              {/* Prev / Next Planet Footer */}
              <div className="flex items-center justify-between gap-3 px-5 md:px-8 py-3 border-t border-white/15 bg-white/[0.02] shrink-0 font-code-md text-[10px] uppercase tracking-[0.14em]">
                <button
                  className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors cursor-pointer"
                  onClick={() => stepChapter(-1)}
                  type="button"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{prevBody.planetName}</span>
                  <span className="hidden sm:inline text-neutral-500">
                    · {prevBody.shortLabel}
                  </span>
                </button>

                <span className="text-neutral-400 tabular-nums">
                  {currentBody.index} / 0{SOLAR_BODIES.length - 1}
                </span>

                <button
                  className="inline-flex items-center gap-1.5 text-white hover:text-neutral-200 transition-colors cursor-pointer"
                  onClick={() => stepChapter(1)}
                  type="button"
                >
                  <span>{nextBody.planetName}</span>
                  <span className="hidden sm:inline text-neutral-400">
                    · {nextBody.shortLabel}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </section>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
