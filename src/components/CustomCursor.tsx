"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const smoothX = useSpring(mouseX, { stiffness: 520, damping: 42, mass: 0.35 });
  const smoothY = useSpring(mouseY, { stiffness: 520, damping: 42, mass: 0.35 });

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!canHover || prefersReduced) return;

    setEnabled(true);

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest<HTMLElement>("[data-cursor]");
      const interactive = target?.closest<HTMLElement>("a, button, input, select, textarea");

      if (cursorZone?.dataset.cursor) {
        setLabel(cursorZone.dataset.cursor);
        setHovered(true);
      } else if (interactive) {
        setLabel(null);
        setHovered(true);
      } else {
        setLabel(null);
        setHovered(false);
      }
    };

    const onLeave = () => setVisible(false);
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 z-[70] pointer-events-none hidden lg:flex items-center justify-center rounded-full border mix-blend-difference"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        opacity: visible ? 1 : 0,
        width: label ? 76 : hovered ? 36 : 14,
        height: label ? 76 : hovered ? 36 : 14,
        backgroundColor: label
          ? "rgba(78, 222, 163, 0.92)"
          : hovered
            ? "rgba(78, 222, 163, 0.14)"
            : "rgba(223, 226, 238, 0.85)",
        borderColor: label
          ? "rgba(78, 222, 163, 1)"
          : hovered
            ? "rgba(78, 222, 163, 0.9)"
            : "rgba(223, 226, 238, 0.4)",
      }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {label && (
        <span className="font-code-md text-[10px] font-semibold tracking-widest text-[#070a10] uppercase">
          {label}
        </span>
      )}
    </motion.div>
  );
}
