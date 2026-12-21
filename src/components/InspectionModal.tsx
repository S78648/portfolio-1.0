"use client";

import { useEffect, type ReactNode } from "react";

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
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const borderClass =
    accent === "primary" ? "border-primary/40" : "border-secondary/40";
  const iconClass = accent === "primary" ? "text-primary" : "text-secondary";
  const buttonClass =
    accent === "primary"
      ? "px-4 py-1.5 rounded bg-primary text-on-primary font-label-md text-label-md"
      : "px-4 py-1.5 rounded bg-secondary text-on-secondary font-label-md text-label-md font-semibold";

  return (
    <div
      className="fixed inset-0 z-50 bg-background/85 backdrop-blur-md flex items-center justify-center p-4"
      id={id}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${id}-title`}
    >
      <div
        className={`bg-surface-container-low border ${borderClass} rounded-lg max-w-2xl w-full p-6 space-y-4 shadow-2xl`}
      >
        <div className="flex justify-between items-center border-b border-outline-variant/30 pb-3">
          <div className="flex items-center gap-2">
            <span className={`material-symbols-outlined ${iconClass}`}>
              {icon}
            </span>
            <h4
              className="font-headline-sm text-headline-sm text-on-surface"
              id={`${id}-title`}
            >
              {title}
            </h4>
          </div>
          <button
            className="text-on-surface-variant hover:text-on-surface font-code-md text-lg cursor-pointer"
            onClick={onClose}
            type="button"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>
        <div className="font-code-md text-code-md bg-surface-container-lowest p-4 rounded border border-outline-variant/30 space-y-2 text-on-surface-variant">
          {children}
        </div>
        <div className="flex justify-end pt-2">
          <button className={`${buttonClass} cursor-pointer`} onClick={onClose} type="button">
            {closeLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
