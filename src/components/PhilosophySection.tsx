"use client";

import { PHILOSOPHY_ITEMS } from "@/data/portfolio";
import { useScene } from "@/components/SceneContext";

export function PhilosophySection() {
  const { setSceneFocus, triggerImpulse } = useScene();

  return (
    <section
      className="relative px-5 md:px-10 max-w-[1520px] mx-auto py-24 md:py-36"
      id="approach"
    >
      {/* Editorial Chapter Header */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 border-b hairline pb-8 mb-12 items-end">
        <span
          aria-hidden="true"
          className="font-display text-[5.5rem] md:text-[8.5rem] font-bold leading-none text-white/[0.06] select-none lg:col-span-3"
          data-chapter-num
        >
          01
        </span>
        <div className="lg:col-span-9 space-y-2" data-reveal>
          <span className="font-code-md text-[11px] uppercase tracking-[0.16em] text-primary">
            {"// Engineering Approach"}
          </span>
          <h2 className="font-display font-bold tracking-[-0.035em] leading-[0.98] text-on-surface text-[clamp(2.2rem,5vw,4.4rem)]">
            Clean Architecture,
            <br />
            <span className="text-on-surface-variant font-normal">
              Predictable Data Access
            </span>
          </h2>
          <p className="font-code-md text-xs text-on-surface-variant pt-1">
            How I build backend &amp; full-stack systems
          </p>
        </div>
      </div>

      {/* Open Asymmetric Editorial Rows (no repetitive boxed cards) */}
      <div className="divide-y hairline border-b hairline">
        {PHILOSOPHY_ITEMS.map((item, idx) => (
          <div
            key={item.index}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-10 md:py-14 group items-start interactive-surface px-2 md:px-4 -mx-2 md:-mx-4"
            data-reveal
            onMouseEnter={() =>
              setSceneFocus(
                idx,
                item.accent === "secondary" ? "#4cd7f6" : "#4edea3"
              )
            }
            onMouseLeave={() => setSceneFocus(-1, null)}
            onClick={() => triggerImpulse(item.accent === "secondary" ? "#4cd7f6" : "#4edea3")}
          >
            <div className="lg:col-span-2 flex items-center gap-3">
              <span
                className={`font-code-md text-xs ${
                  item.accent === "secondary" ? "text-secondary" : "text-primary"
                }`}
              >
                {item.index}
              </span>
              <span
                className={`material-symbols-outlined text-2xl transition-transform duration-300 group-hover:scale-110 ${
                  item.accent === "secondary" ? "text-secondary" : "text-primary"
                }`}
              >
                {item.icon}
              </span>
            </div>

            <div className="lg:col-span-5">
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-on-surface tracking-[-0.02em] group-hover:text-primary transition-colors">
                {item.title}
              </h3>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                {item.description}
              </p>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-code-md text-[11px] uppercase tracking-wider">
                {item.flow.map((step, sIdx) => (
                  <span key={step} className="inline-flex items-center gap-2">
                    <span
                      className={
                        sIdx === 0
                          ? "text-primary"
                          : sIdx === item.flow.length - 1
                            ? "text-tertiary"
                            : "text-on-surface"
                      }
                    >
                      {step}
                    </span>
                    {sIdx < item.flow.length - 1 && (
                      <span className="text-white/25">→</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
