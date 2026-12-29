"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SYSTEM_PATTERNS } from "@/data/portfolio";

export function SystemDesignSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SYSTEM_PATTERNS[activeIdx];

  return (
    <section className="space-y-8" id="system-design">
      <div className="space-y-2 border-b border-white/12 pb-6">
        <div className="font-code-md text-[11px] uppercase tracking-[0.16em] text-neutral-400">
          04 / Mars · System Design
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-white leading-tight">
          System Design Patterns
        </h2>
        <p className="text-sm text-neutral-400">
          Conceptual blueprints (non-benchmark)
        </p>
      </div>

      {/* Monochrome Pattern Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {SYSTEM_PATTERNS.map((pattern, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={pattern.id}
              className={`text-left p-4 border transition-colors cursor-pointer ${
                isSelected
                  ? "bg-white text-black border-white"
                  : "bg-[#0a0a0a] text-neutral-300 border-white/12 hover:border-white/40"
              }`}
              onClick={() => setActiveIdx(idx)}
              type="button"
            >
              <div
                className={`font-code-md text-[10px] uppercase tracking-wider ${
                  isSelected ? "text-neutral-700" : "text-neutral-500"
                }`}
              >
                {pattern.index} · {pattern.tag}
              </div>
              <div className="font-display text-base font-semibold mt-1">
                {pattern.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Blueprint Display */}
      <motion.div
        key={current.id}
        animate={{ opacity: 1, y: 0 }}
        className="border border-white/15 bg-[#0a0a0a] p-6 space-y-6"
        initial={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.24 }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-4">
          <h3 className="font-display text-xl font-bold text-white">
            {current.title}
          </h3>
          <span className="font-code-md text-[10px] uppercase tracking-wider text-neutral-400">
            {current.tag}
          </span>
        </div>

        <p className="text-[15px] text-neutral-300 leading-relaxed">
          {current.description}
        </p>

        <div className="space-y-3 font-code-md text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
            {current.pipeline.map((node) => (
              <div
                key={node}
                className="p-3 border border-white/12 bg-black/70 text-neutral-200"
              >
                {node}
              </div>
            ))}
          </div>

          {/* Animated data packet flow line */}
          <div aria-hidden="true" className="relative h-[2px] bg-white/10 overflow-hidden rounded-full">
            <span className="absolute top-0 bottom-0 w-1/5 bg-gradient-to-r from-transparent via-white to-transparent packet-slide" />
          </div>

          <div className="p-3.5 border border-white/35 bg-white/[0.06] text-center text-white font-medium">
            {current.highlight}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-neutral-400 pt-1">
            <span>{current.leftMeta}</span>
            <span>{current.rightMeta}</span>
          </div>
        </div>

        <div className="border-t border-white/12 pt-4 flex flex-wrap items-center justify-between gap-2 font-code-md text-[10px] uppercase tracking-wider text-neutral-400">
          <span>{current.patternLabel}</span>
          <span className="text-white">{current.outcomeLabel}</span>
        </div>
      </motion.div>
    </section>
  );
}
