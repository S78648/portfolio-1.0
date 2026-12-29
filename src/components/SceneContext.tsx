"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from "react";
import { CHAPTER_NODES, type SceneChapterId } from "@/data/portfolio";

export type ViewMode = "orbit" | "scroll";

export interface SceneSignal {
  chapter: SceneChapterId;
  chapterIdx: number;
  accentHex: string | null;
  focusIndex: number; // -1 = neutral, 0..N = highlighted node/pattern
  impulse: number; // incremented on clicks / tab switches for shader wave
  interactMode: boolean; // optional orbit mode toggle
  viewMode: ViewMode;
  orbitDragOffset: number; // extra radians while dragging the orbital dial
}

interface SceneContextValue {
  signalRef: MutableRefObject<SceneSignal>;
  activeChapter: SceneChapterId;
  activeChapterIdx: number;
  direction: 1 | -1;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  setActiveChapter: (chapter: SceneChapterId) => void;
  navigateToChapter: (chapter: SceneChapterId) => void;
  stepChapter: (delta: 1 | -1) => void;
  setSceneFocus: (focusIndex: number, accentHex?: string | null) => void;
  triggerImpulse: (accentHex?: string | null) => void;
  interactMode: boolean;
  toggleInteractMode: () => void;
}

const SceneContext = createContext<SceneContextValue | null>(null);

export function SceneProvider({ children }: { children: ReactNode }) {
  const [activeChapter, setActiveChapterState] =
    useState<SceneChapterId>("hero");
  const [direction, setDirection] = useState<1 | -1>(1);
  const [viewMode, setViewModeState] = useState<ViewMode>("orbit");
  const [interactMode, setInteractMode] = useState(false);

  const signalRef = useRef<SceneSignal>({
    chapter: "hero",
    chapterIdx: 0,
    accentHex: null,
    focusIndex: -1,
    impulse: 0,
    interactMode: false,
    viewMode: "orbit",
    orbitDragOffset: 0,
  });

  const activeChapterIdx = CHAPTER_NODES.findIndex(
    (node) => node.id === activeChapter
  );

  const setActiveChapter = useCallback((chapter: SceneChapterId) => {
    const nextIdx = CHAPTER_NODES.findIndex((n) => n.id === chapter);
    if (nextIdx === -1) return;
    const prevIdx = signalRef.current.chapterIdx;
    if (prevIdx !== nextIdx) {
      // Choose shortest direction around the circle
      const count = CHAPTER_NODES.length;
      const forward = (nextIdx - prevIdx + count) % count;
      const backward = (prevIdx - nextIdx + count) % count;
      setDirection(forward <= backward ? 1 : -1);
    }
    signalRef.current.chapter = chapter;
    signalRef.current.chapterIdx = nextIdx;
    setActiveChapterState((prev) => (prev === chapter ? prev : chapter));
  }, []);

  const navigateToChapter = useCallback(
    (chapter: SceneChapterId) => {
      const node = CHAPTER_NODES.find((n) => n.id === chapter);
      setActiveChapter(chapter);
      signalRef.current.impulse += 1;
      signalRef.current.accentHex = node?.accentHex ?? null;

      if (signalRef.current.viewMode === "orbit") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        // Update hash cleanly without jump
        if (typeof window !== "undefined") {
          window.history.replaceState(null, "", `#${chapter}`);
        }
      } else {
        const dest = document.getElementById(chapter);
        if (dest) {
          dest.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    },
    [setActiveChapter]
  );

  const stepChapter = useCallback(
    (delta: 1 | -1) => {
      const count = CHAPTER_NODES.length;
      const current = signalRef.current.chapterIdx;
      const nextIdx = (current + delta + count) % count;
      const nextNode = CHAPTER_NODES[nextIdx];
      setDirection(delta);
      navigateToChapter(nextNode.id);
    },
    [navigateToChapter]
  );

  const setViewMode = useCallback((mode: ViewMode) => {
    signalRef.current.viewMode = mode;
    signalRef.current.impulse += 1;
    setViewModeState(mode);
    if (mode === "orbit") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, []);

  const setSceneFocus = useCallback(
    (focusIndex: number, accentHex: string | null = null) => {
      signalRef.current.focusIndex = focusIndex;
      signalRef.current.accentHex = accentHex;
    },
    []
  );

  const triggerImpulse = useCallback((accentHex?: string | null) => {
    signalRef.current.impulse += 1;
    if (accentHex !== undefined) {
      signalRef.current.accentHex = accentHex;
    }
  }, []);

  const toggleInteractMode = useCallback(() => {
    setInteractMode((prev) => {
      const next = !prev;
      signalRef.current.interactMode = next;
      signalRef.current.impulse += 1;
      return next;
    });
  }, []);

  return (
    <SceneContext.Provider
      value={{
        signalRef,
        activeChapter,
        activeChapterIdx: activeChapterIdx >= 0 ? activeChapterIdx : 0,
        direction,
        viewMode,
        setViewMode,
        setActiveChapter,
        navigateToChapter,
        stepChapter,
        setSceneFocus,
        triggerImpulse,
        interactMode,
        toggleInteractMode,
      }}
    >
      {children}
    </SceneContext.Provider>
  );
}

export function useScene() {
  const ctx = useContext(SceneContext);
  if (!ctx) {
    throw new Error("useScene must be used within a SceneProvider");
  }
  return ctx;
}
