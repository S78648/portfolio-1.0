"use client";

import { useEffect, type ReactNode } from "react";
import { GitBranch, Network, X } from "lucide-react";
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
  closeLabel = "Close Trace",
  children,
}: InspectionModalProps) {
  const IconComp = icon === "hub" ? Network : GitBranch;
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          exit={{ opacity: 0 }}
          id={id}
          initial={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${id}-title`}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-[#050505] border border-white/20 max-w-2xl w-full p-6 md:p-8 space-y-5 shadow-2xl"
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22 }}
          >
            <div className="flex justify-between items-center border-b border-white/12 pb-4">
              <div className="flex items-center gap-2.5">
                <IconComp className="w-4 h-4 text-white" />
                <h4
                  className="font-display text-lg font-semibold text-white"
                  id={`${id}-title`}
                >
                  {title}
                </h4>
              </div>
              <button
                aria-label="Close modal"
                className="text-neutral-400 hover:text-white font-code-md text-lg cursor-pointer px-2"
                onClick={onClose}
                type="button"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="font-code-md text-xs bg-black p-5 border border-white/12 space-y-2 text-neutral-300">
              {children}
            </div>
            <div className="flex justify-end">
              <button
                className="px-5 py-2 rounded-full bg-white text-black font-code-md text-[11px] font-semibold uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer"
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
