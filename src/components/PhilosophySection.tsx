"use client";

import { BarChart3, Layers } from "lucide-react";
import { PHILOSOPHY_ITEMS } from "@/data/portfolio";

export function PhilosophySection() {
  return (
    <section className="space-y-8" id="approach">
      <div className="space-y-2 border-b border-white/12 pb-6">
        <div className="font-code-md text-[11px] uppercase tracking-[0.16em] text-neutral-400">
          01 / Mercury · Engineering Approach
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-white leading-tight">
          Clean Architecture, Predictable Data Access
        </h2>
        <p className="text-sm text-neutral-400">
          How I build backend &amp; full-stack systems
        </p>
      </div>

      <div className="divide-y divide-white/12 border-b border-white/12">
        {PHILOSOPHY_ITEMS.map((item) => (
          <div key={item.index} className="py-7 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-code-md text-[11px] text-neutral-500">
                {item.index}
              </span>
              {item.icon === "query_stats" ? (
                <BarChart3 className="w-4 h-4 text-white" />
              ) : (
                <Layers className="w-4 h-4 text-white" />
              )}
              <h3 className="font-display text-xl font-semibold text-white tracking-tight">
                {item.title}
              </h3>
            </div>
            <p className="text-[15px] text-neutral-300 leading-relaxed">
              {item.description}
            </p>
            <div className="flex flex-wrap items-center gap-2 font-code-md text-[11px] uppercase tracking-wider text-neutral-400">
              {item.flow.map((step, sIdx) => (
                <span key={step} className="inline-flex items-center gap-2">
                  <span className={sIdx === 0 ? "text-white" : "text-neutral-400"}>
                    {step}
                  </span>
                  {sIdx < item.flow.length - 1 && (
                    <span className="text-neutral-600">→</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
