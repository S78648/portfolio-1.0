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
import { SOLAR_BODIES, type CelestialId } from "@/data/portfolio";

export interface SceneSignal {
  activeBody: CelestialId;
  panelOpen: boolean;
  hoveredBody: CelestialId | null;
  focusIndex: number;
  accentHex: string | null;
  impulse: number;
  pauseOrbits: boolean;
}

interface SceneContextValue {
  signalRef: MutableRefObject<SceneSignal>;
  activeChapter: CelestialId;
  activeChapterIdx: number;
  panelOpen: boolean;
  hoveredBody: CelestialId | null;
  setHoveredBody: (id: CelestialId | null) => void;
  openPlanetPanel: (id: CelestialId) => void;
  closePanelToOverview: () => void;
  navigateToChapter: (id: CelestialId) => void;
  setActiveChapter: (id: CelestialId) => void;
  stepChapter: (delta: 1 | -1) => void;
  setSceneFocus: (focusIndex: number, accentHex?: string | null) => void;
  triggerImpulse: (accentHex?: string | null) => void;
  pauseOrbits: boolean;
  togglePauseOrbits: () => void;
}

const SceneContext = createContext<SceneContextValue | null>(null);

export function SceneProvider({ children }: { children: ReactNode }) {
  const [activeChapter, setActiveChapterState] = useState<CelestialId>("hero");
  const [panelOpen, setPanelOpen] = useState(false);
  const [hoveredBody, setHoveredBodyState] = useState<CelestialId | null>(null);
  const [pauseOrbits, setPauseOrbits] = useState(false);

  const signalRef = useRef<SceneSignal>({
    activeBody: "hero",
    panelOpen: false,
    hoveredBody: null,
    focusIndex: -1,
    accentHex: null,
    impulse: 0,
    pauseOrbits: false,
  });

  const activeChapterIdx = SOLAR_BODIES.findIndex(
    (b) => b.id === activeChapter
  );

  const setHoveredBody = useCallback((id: CelestialId | null) => {
    signalRef.current.hoveredBody = id;
    setHoveredBodyState((prev) => (prev === id ? prev : id));
  }, []);

  const openPlanetPanel = useCallback((id: CelestialId) => {
    const body = SOLAR_BODIES.find((b) => b.id === id);
    signalRef.current.activeBody = id;
    signalRef.current.panelOpen = true;
    signalRef.current.accentHex = body?.accentHex ?? null;
    signalRef.current.impulse += 1;
    setActiveChapterState(id);
    setPanelOpen(true);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${body?.planetName.toLowerCase() ?? id}`);
    }
  }, []);

  const closePanelToOverview = useCallback(() => {
    signalRef.current.activeBody = "hero";
    signalRef.current.panelOpen = false;
    signalRef.current.accentHex = null;
    signalRef.current.impulse += 1;
    setActiveChapterState("hero");
    setPanelOpen(false);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", "#sun");
    }
  }, []);

  const navigateToChapter = useCallback(
    (id: CelestialId) => {
      if (id === "hero" && !signalRef.current.panelOpen) {
        openPlanetPanel("hero");
        return;
      }
      openPlanetPanel(id);
    },
    [openPlanetPanel]
  );

  const setActiveChapter = useCallback((id: CelestialId) => {
    signalRef.current.activeBody = id;
    setActiveChapterState(id);
  }, []);

  const stepChapter = useCallback(
    (delta: 1 | -1) => {
      const idx = SOLAR_BODIES.findIndex(
        (b) => b.id === signalRef.current.activeBody
      );
      const count = SOLAR_BODIES.length;
      const nextIdx = (((idx < 0 ? 0 : idx) + delta) % count + count) % count;
      openPlanetPanel(SOLAR_BODIES[nextIdx].id);
    },
    [openPlanetPanel]
  );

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

  const togglePauseOrbits = useCallback(() => {
    setPauseOrbits((prev) => {
      const next = !prev;
      signalRef.current.pauseOrbits = next;
      return next;
    });
  }, []);

  return (
    <SceneContext.Provider
      value={{
        signalRef,
        activeChapter,
        activeChapterIdx: activeChapterIdx >= 0 ? activeChapterIdx : 0,
        panelOpen,
        hoveredBody,
        setHoveredBody,
        openPlanetPanel,
        closePanelToOverview,
        navigateToChapter,
        setActiveChapter,
        stepChapter,
        setSceneFocus,
        triggerImpulse,
        pauseOrbits,
        togglePauseOrbits,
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
