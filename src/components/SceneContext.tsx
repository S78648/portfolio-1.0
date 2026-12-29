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
import type { SceneChapterId } from "@/data/portfolio";

export interface SceneSignal {
  chapter: SceneChapterId;
  accentHex: string | null;
  focusIndex: number; // -1 = neutral, 0..N = highlighted node/pattern
  impulse: number; // incremented on clicks / tab switches for shader wave
  interactMode: boolean; // optional orbit mode toggle
}

interface SceneContextValue {
  signalRef: MutableRefObject<SceneSignal>;
  activeChapter: SceneChapterId;
  setActiveChapter: (chapter: SceneChapterId) => void;
  setSceneFocus: (focusIndex: number, accentHex?: string | null) => void;
  triggerImpulse: (accentHex?: string | null) => void;
  interactMode: boolean;
  toggleInteractMode: () => void;
}

const SceneContext = createContext<SceneContextValue | null>(null);

export function SceneProvider({ children }: { children: ReactNode }) {
  const [activeChapter, setActiveChapterState] =
    useState<SceneChapterId>("hero");
  const [interactMode, setInteractMode] = useState(false);

  const signalRef = useRef<SceneSignal>({
    chapter: "hero",
    accentHex: null,
    focusIndex: -1,
    impulse: 0,
    interactMode: false,
  });

  const setActiveChapter = useCallback((chapter: SceneChapterId) => {
    signalRef.current.chapter = chapter;
    setActiveChapterState((prev) => (prev === chapter ? prev : chapter));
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
        setActiveChapter,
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
