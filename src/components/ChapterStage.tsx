"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CHAPTER_NODES, type SceneChapterId } from "@/data/portfolio";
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

function renderSection(id: SceneChapterId) {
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

export function ChapterStage() {
  const {
    activeChapter,
    activeChapterIdx,
    direction,
    viewMode,
    setActiveChapter,
    stepChapter,
  } = useScene();

  // Honour deep link hash (e.g. /#contact) on initial mount
  useEffect(() => {
    const hash = window.location.hash.replace("#", "") as SceneChapterId;
    if (hash && CHAPTER_NODES.some((n) => n.id === hash)) {
      setActiveChapter(hash);
    }
  }, [setActiveChapter]);

  if (viewMode === "scroll") {
    return (
      <>
        <main className="relative z-10 w-full pb-20 xl:pb-0">
          <HeroSection />
          <PhilosophySection />
          <ExperienceSection />
          <ProjectsSection />
          <SystemDesignSection />
          <TechStackSection />
          <CredentialsSection />
          <ContactSection />
        </main>
        <Footer />
      </>
    );
  }

  const prevNode =
    CHAPTER_NODES[
      (activeChapterIdx - 1 + CHAPTER_NODES.length) % CHAPTER_NODES.length
    ];
  const nextNode = CHAPTER_NODES[(activeChapterIdx + 1) % CHAPTER_NODES.length];
  const currentNode = CHAPTER_NODES[activeChapterIdx];

  return (
    <main className="relative z-10 w-full min-h-[100svh] flex flex-col justify-between pb-24 xl:pb-10">
      <AnimatePresence custom={direction} mode="wait">
        <motion.div
          key={activeChapter}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          className="w-full"
          custom={direction}
          exit={{ opacity: 0, x: direction > 0 ? -42 : 42, scale: 0.985 }}
          initial={{ opacity: 0, x: direction > 0 ? 48 : -48, scale: 0.985 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        >
          {renderSection(activeChapter)}
        </motion.div>
      </AnimatePresence>

      {/* Editorial Chapter Step Bar (Prev / Next Node) */}
      <div className="px-5 md:px-10 max-w-[1520px] w-full mx-auto pt-4 xl:pr-72">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t hairline pt-5 font-code-md text-[11px] uppercase tracking-[0.14em]">
          <button
            className="inline-flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors cursor-pointer group"
            onClick={() => stepChapter(-1)}
            type="button"
          >
            <span className="material-symbols-outlined text-base transition-transform group-hover:-translate-x-1">
              west
            </span>
            <span>
              {prevNode.index} · {prevNode.label}
            </span>
          </button>

          <span
            className="hidden sm:inline-flex items-center gap-2"
            style={{ color: currentNode.accentHex }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full pulse-dot"
              style={{ backgroundColor: currentNode.accentHex }}
            />
            {currentNode.index} / 0{CHAPTER_NODES.length - 1} ·{" "}
            {currentNode.label}
          </span>

          <button
            className="inline-flex items-center gap-2 text-on-surface hover:text-primary transition-colors cursor-pointer group"
            onClick={() => stepChapter(1)}
            type="button"
          >
            <span>
              {nextNode.index} · {nextNode.label}
            </span>
            <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-1">
              east
            </span>
          </button>
        </div>
      </div>
    </main>
  );
}
