"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { CHAPTER_NODES } from "@/data/portfolio";
import { useScene } from "@/components/SceneContext";

const RING_SIZE = 196;
const CENTER = RING_SIZE / 2;
const RADIUS = 74;
const STEP_DEG = 360 / CHAPTER_NODES.length;

function getAngleFromCenter(clientX: number, clientY: number, rect: DOMRect) {
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  return Math.atan2(clientY - cy, clientX - cx);
}

export function OrbitalNavDial() {
  const {
    activeChapter,
    activeChapterIdx,
    navigateToChapter,
    stepChapter,
    setSceneFocus,
    signalRef,
    viewMode,
  } = useScene();

  const dialRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const startAngleRef = useRef(0);
  const dragDeltaDegRef = useRef(0);
  const [dragDeg, setDragDeg] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const activeNode = CHAPTER_NODES[activeChapterIdx] ?? CHAPTER_NODES[0];
  // Rotate the dial so the active node always sits at the top/left focal marker (-90° = 12 o'clock)
  const baseRotationDeg = -activeChapterIdx * STEP_DEG;
  const totalRotationDeg = baseRotationDeg + dragDeg;

  // Keyboard arrow navigation when in Orbit mode (outside inputs/textareas/selects)
  useEffect(() => {
    if (viewMode !== "orbit") return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        stepChapter(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepChapter(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [viewMode, stepChapter]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    // Allow button clicks on nodes without triggering drag start snap
    if ((e.target as HTMLElement).closest("button[data-node-btn='true']")) {
      return;
    }
    const dial = dialRef.current;
    if (!dial) return;
    draggingRef.current = true;
    setIsDragging(true);
    dragDeltaDegRef.current = 0;
    const rect = dial.getBoundingClientRect();
    startAngleRef.current = getAngleFromCenter(e.clientX, e.clientY, rect);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !dialRef.current) return;
    const rect = dialRef.current.getBoundingClientRect();
    const angle = getAngleFromCenter(e.clientX, e.clientY, rect);
    let deltaRad = angle - startAngleRef.current;
    while (deltaRad > Math.PI) deltaRad -= Math.PI * 2;
    while (deltaRad < -Math.PI) deltaRad += Math.PI * 2;
    const deltaDeg = (deltaRad * 180) / Math.PI;
    dragDeltaDegRef.current = deltaDeg;
    setDragDeg(deltaDeg);
    // Sync 3D WebGL orbital ring in real time while dragging!
    signalRef.current.orbitDragOffset = deltaRad;
  };

  const finishDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if not captured
    }

    const delta = dragDeltaDegRef.current;
    dragDeltaDegRef.current = 0;
    setDragDeg(0);
    signalRef.current.orbitDragOffset = 0;

    // Snap clockwise/counter-clockwise to nearest node
    const steps = -Math.round(delta / STEP_DEG);
    if (steps !== 0) {
      const count = CHAPTER_NODES.length;
      const nextIdx = (((activeChapterIdx + steps) % count) + count) % count;
      navigateToChapter(CHAPTER_NODES[nextIdx].id);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaY) < 12 && Math.abs(e.deltaX) < 12) return;
    e.preventDefault();
    stepChapter(e.deltaY > 0 || e.deltaX > 0 ? 1 : -1);
  };

  return (
    <>
      {/* Desktop Interactive Rotatable 3D Orbital Circle Dial */}
      <aside
        aria-label="Orbital section navigation"
        className="hidden xl:flex fixed right-7 bottom-7 z-40 flex-col items-center select-none"
      >
        <div
          className={`relative rounded-full bg-[#070a10]/70 backdrop-blur-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-shadow ${
            isDragging
              ? "cursor-grabbing shadow-[0_0_32px_rgba(78,222,163,0.22)]"
              : "cursor-grab"
          }`}
          data-cursor="DRAG"
          onPointerCancel={finishDrag}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onWheel={handleWheel}
          ref={dialRef}
          style={{ width: RING_SIZE, height: RING_SIZE, touchAction: "none" }}
        >
          {/* Fixed top focal notch marker */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 -top-1.5 -translate-x-1/2 w-2.5 h-2.5 rotate-45 z-20 transition-colors"
            style={{
              backgroundColor: activeNode.accentHex,
              boxShadow: `0 0 12px ${activeNode.accentHex}`,
            }}
          />

          {/* Decorative SVG track rings */}
          <svg
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            height={RING_SIZE}
            viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
            width={RING_SIZE}
          >
            <circle
              cx={CENTER}
              cy={CENTER}
              fill="none"
              r={RADIUS}
              stroke="rgba(223,226,238,0.16)"
              strokeDasharray="3 5"
              strokeWidth="1"
            />
            <circle
              cx={CENTER}
              cy={CENTER}
              fill="none"
              r={RADIUS - 26}
              stroke="rgba(223,226,238,0.08)"
              strokeWidth="1"
            />
          </svg>

          {/* Rotating ring containing all 8 clickable section nodes */}
          <div
            className="absolute inset-0"
            style={{
              transform: `rotate(${totalRotationDeg}deg)`,
              transition: isDragging
                ? "none"
                : "transform 0.62s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {CHAPTER_NODES.map((node, idx) => {
              const angleRad = ((idx * STEP_DEG - 90) * Math.PI) / 180;
              const x = CENTER + Math.cos(angleRad) * RADIUS;
              const y = CENTER + Math.sin(angleRad) * RADIUS;
              const isActive = node.id === activeChapter;

              return (
                <button
                  key={node.id}
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`Go to ${node.label}`}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-none"
                  data-node-btn="true"
                  onClick={() => navigateToChapter(node.id)}
                  onMouseEnter={() => setSceneFocus(idx, node.accentHex)}
                  onMouseLeave={() => setSceneFocus(-1, null)}
                  style={{
                    left: x,
                    top: y,
                    transform: `translate(-50%, -50%) rotate(${-totalRotationDeg}deg)`,
                    transition: isDragging
                      ? "none"
                      : "transform 0.62s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  title={`${node.index} · ${node.label}`}
                  type="button"
                >
                  <span
                    className={`flex items-center justify-center rounded-full border font-code-md text-[9px] font-semibold transition-all ${
                      isActive
                        ? "w-8 h-8 text-[#070a10] scale-110"
                        : "w-6 h-6 bg-[#0b1019] text-on-surface-variant border-white/20 hover:border-primary hover:text-on-surface hover:scale-110"
                    }`}
                    style={
                      isActive
                        ? {
                            backgroundColor: node.accentHex,
                            borderColor: node.accentHex,
                            boxShadow: `0 0 18px ${node.accentHex}aa`,
                          }
                        : undefined
                    }
                  >
                    {node.index}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Center readout + Prev/Next controls */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-8">
            <span
              className="font-code-md text-[9px] uppercase tracking-[0.18em]"
              style={{ color: activeNode.accentHex }}
            >
              NODE {activeNode.index} / 0{CHAPTER_NODES.length - 1}
            </span>
            <span className="font-display text-sm font-bold text-on-surface tracking-tight leading-tight mt-0.5">
              {activeNode.label}
            </span>
            <span className="font-code-md text-[8px] uppercase tracking-[0.16em] text-on-surface-variant/65 mt-1">
              {isDragging ? "Spinning..." : "Drag Circle"}
            </span>
          </div>
        </div>

        {/* Crisp Prev / Next controls beneath the circle */}
        <div className="flex items-center gap-2 mt-2.5">
          <button
            aria-label="Previous node"
            className="w-8 h-8 rounded-full border border-white/15 bg-[#070a10]/80 backdrop-blur-md text-on-surface-variant hover:text-primary hover:border-primary/50 flex items-center justify-center transition-colors cursor-pointer"
            onClick={() => stepChapter(-1)}
            type="button"
          >
            <span className="material-symbols-outlined text-sm">
              chevron_left
            </span>
          </button>
          <span className="font-code-md text-[10px] uppercase tracking-[0.14em] text-on-surface-variant min-w-[78px] text-center">
            ← / → Keys
          </span>
          <button
            aria-label="Next node"
            className="w-8 h-8 rounded-full border border-white/15 bg-[#070a10]/80 backdrop-blur-md text-on-surface-variant hover:text-primary hover:border-primary/50 flex items-center justify-center transition-colors cursor-pointer"
            onClick={() => stepChapter(1)}
            type="button"
          >
            <span className="material-symbols-outlined text-sm">
              chevron_right
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile / Tablet Compact Arc Bar */}
      <nav
        aria-label="Orbital node switcher"
        className="xl:hidden fixed bottom-4 inset-x-3 z-40 flex items-center gap-1.5 px-2 py-2 rounded-full bg-[#070a10]/90 backdrop-blur-xl border border-white/15 shadow-2xl overflow-x-auto no-scrollbar"
      >
        <button
          aria-label="Previous section"
          className="shrink-0 w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-on-surface-variant hover:text-primary cursor-pointer"
          onClick={() => stepChapter(-1)}
          type="button"
        >
          <span className="material-symbols-outlined text-base">
            chevron_left
          </span>
        </button>

        <div className="flex items-center gap-1 flex-1 justify-start sm:justify-center overflow-x-auto">
          {CHAPTER_NODES.map((node) => {
            const isActive = node.id === activeChapter;
            return (
              <button
                key={node.id}
                aria-current={isActive ? "step" : undefined}
                className={`shrink-0 px-2.5 py-1.5 rounded-full font-code-md text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? "text-[#070a10] font-semibold"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
                onClick={() => navigateToChapter(node.id)}
                style={
                  isActive
                    ? { backgroundColor: node.accentHex }
                    : undefined
                }
                type="button"
              >
                {isActive ? `${node.index} ${node.shortLabel}` : node.index}
              </button>
            );
          })}
        </div>

        <button
          aria-label="Next section"
          className="shrink-0 w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-on-surface-variant hover:text-primary cursor-pointer"
          onClick={() => stepChapter(1)}
          type="button"
        >
          <span className="material-symbols-outlined text-base">
            chevron_right
          </span>
        </button>
      </nav>
    </>
  );
}
