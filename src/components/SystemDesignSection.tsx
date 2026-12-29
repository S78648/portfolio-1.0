"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SYSTEM_PATTERNS } from "@/data/portfolio";
import { useScene } from "@/components/SceneContext";

const ACCENT_HEX = {
  primary: "#4edea3",
  secondary: "#4cd7f6",
  tertiary: "#ffb95f",
} as const;

export function SystemDesignSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const { setSceneFocus, triggerImpulse } = useScene();

  const current = SYSTEM_PATTERNS[activeIdx];
  const currentHex = ACCENT_HEX[current.accent];

  return (
    <section
      className="relative px-5 md:px-10 max-w-[1520px] mx-auto py-24 md:py-36"
      id="system-design"
    >
      {/* Chapter Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-b hairline pb-8 mb-12 items-end">
        <span
          aria-hidden="true"
          className="font-display text-[5.5rem] md:text-[8.5rem] font-bold leading-none text-white/[0.06] select-none lg:col-span-3"
          data-chapter-num
        >
          04
        </span>
        <div className="lg:col-span-9 flex flex-col md:flex-row md:items-end justify-between gap-4" data-reveal>
          <div className="space-y-2">
            <span className="font-code-md text-[11px] uppercase tracking-[0.16em] text-primary">
              {"// Reference Architecture Blueprints"}
            </span>
            <h2 className="font-display font-bold tracking-[-0.035em] leading-[0.98] text-on-surface text-[clamp(2.2rem,5vw,4.4rem)]">
              System Design
              <br />
              <span className="text-on-surface-variant font-normal">
                Patterns
              </span>
            </h2>
          </div>
          <span className="font-code-md text-[11px] uppercase tracking-wider text-on-surface-variant">
            Conceptual blueprints (non-benchmark)
          </span>
        </div>
      </div>

      {/* Interactive Split: Selector Ledger + Live Blueprint Focus */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Pattern Selector */}
        <div className="lg:col-span-5 divide-y hairline border-t border-b hairline" data-reveal>
          {SYSTEM_PATTERNS.map((pattern, idx) => {
            const isSelected = idx === activeIdx;
            const hex = ACCENT_HEX[pattern.accent];
            return (
              <button
                key={pattern.id}
                className={`w-full text-left py-6 px-3 flex items-start justify-between gap-4 transition-colors cursor-pointer group ${
                  isSelected ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"
                }`}
                data-cursor="INSPECT"
                onClick={() => {
                  setActiveIdx(idx);
                  setSceneFocus(idx, hex);
                  triggerImpulse(hex);
                }}
                onMouseEnter={() => setSceneFocus(idx, hex)}
                onMouseLeave={() => setSceneFocus(activeIdx, currentHex)}
                type="button"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3 font-code-md text-[11px] uppercase tracking-wider">
                    <span style={{ color: isSelected ? hex : "#86948a" }}>
                      {pattern.index}
                    </span>
                    <span className="text-on-surface-variant">
                      {pattern.tag}
                    </span>
                  </div>
                  <h3
                    className={`font-display text-xl md:text-2xl font-semibold tracking-[-0.02em] transition-colors ${
                      isSelected
                        ? "text-on-surface"
                        : "text-on-surface-variant group-hover:text-on-surface"
                    }`}
                  >
                    {pattern.title}
                  </h3>
                </div>
                <span
                  className="material-symbols-outlined text-xl pt-1 transition-colors"
                  style={{ color: isSelected ? hex : "rgba(223,226,238,0.3)" }}
                >
                  {pattern.icon}
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Active Blueprint Display */}
        <motion.div
          key={current.id}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-7 border hairline bg-[#0a0f18]/75 backdrop-blur-md p-7 md:p-10 space-y-8"
          initial={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b hairline pb-4">
            <div className="flex items-center gap-2.5">
              <span
                className="material-symbols-outlined text-2xl"
                style={{ color: currentHex }}
              >
                {current.icon}
              </span>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-on-surface tracking-[-0.02em]">
                {current.title}
              </h3>
            </div>
            <span
              className="font-code-md text-[11px] uppercase tracking-wider"
              style={{ color: currentHex }}
            >
              {current.tag}
            </span>
          </div>

          <p className="text-body-lg text-on-surface-variant leading-relaxed">
            {current.description}
          </p>

          <div className="space-y-4 font-code-md text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-center">
              {current.pipeline.map((node) => (
                <div
                  key={node}
                  className="p-3.5 border hairline bg-white/[0.02] text-on-surface"
                >
                  {node}
                </div>
              ))}
            </div>

            <div
              className="p-4 border text-center font-semibold"
              style={{
                borderColor: `${currentHex}66`,
                backgroundColor: `${currentHex}12`,
                color: currentHex,
              }}
            >
              {current.highlight}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] pt-1">
              <span className="text-primary">{current.leftMeta}</span>
              <span className="text-tertiary">{current.rightMeta}</span>
            </div>
          </div>

          <div className="border-t hairline pt-4 flex flex-wrap items-center justify-between gap-2 font-code-md text-[11px] uppercase tracking-wider text-on-surface-variant">
            <span>{current.patternLabel}</span>
            <span style={{ color: currentHex }}>{current.outcomeLabel}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
