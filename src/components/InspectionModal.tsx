"use client";

import { useEffect, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface InspectionModalProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  title: string;
  icon: string;
  accent: "primary" | "secondary";
  closeLabel?: string;
  children: ReactNode;
}

export function InspectionModal({
  id,
  isOpen,
  onClose,
  title,
  icon,
  accent,
  closeLabel = "Close Trace",
  children,
}: InspectionModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const borderClass =
    accent === "primary" ? "border-primary/40" : "border-secondary/40";
  const iconClass = accent === "primary" ? "text-primary" : "text-secondary";
  const buttonClass =
    accent === "primary"
      ? "px-5 py-2 rounded-full bg-primary text-[#070a10] font-code-md text-xs font-semibold uppercase tracking-wider hover:bg-primary-fixed transition-colors"
      : "px-5 py-2 rounded-full bg-secondary text-[#070a10] font-code-md text-xs font-semibold uppercase tracking-wider hover:bg-secondary-fixed transition-colors";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[80] bg-[#070a10]/85 backdrop-blur-lg flex items-center justify-center p-4"
          exit={{ opacity: 0 }}
          id={id}
          initial={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${id}-title`}
          transition={{ duration: 0.22 }}
        >
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className={`bg-[#0b1019] border ${borderClass} rounded-xl max-w-2xl w-full p-6 md:p-8 space-y-5 shadow-2xl scanline-overlay`}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
          >
            <div className="flex justify-between items-center border-b hairline pb-4">
              <div className="flex items-center gap-2.5">
                <span className={`material-symbols-outlined ${iconClass}`}>
                  {icon}
                </span>
                <h4
                  className="font-display text-lg md:text-xl font-semibold text-on-surface"
                  id={`${id}-title`}
                >
                  {title}
                </h4>
              </div>
              <button
                aria-label="Close modal"
                className="text-on-surface-variant hover:text-on-surface font-code-md text-lg cursor-pointer px-2"
                onClick={onClose}
                type="button"
              >
                ✕
              </button>
            </div>
            <div className="font-code-md text-code-md bg-[#070a10] p-5 rounded-lg border hairline space-y-2 text-on-surface-variant">
              {children}
            </div>
            <div className="flex justify-end pt-1">
              <button
                className={`${buttonClass} cursor-pointer`}
                onClick={onClose}
                type="button"
              >
                {closeLabel}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
