"use client";

import { TECH_STACK_GROUPS } from "@/data/portfolio";
import { useScene } from "@/components/SceneContext";

const MARQUEE_ITEMS = [
  "JAVA",
  "SPRING BOOT",
  "POSTGRESQL",
  "REDIS PUB/SUB",
  "WEBSOCKET",
  "SOCKET.IO",
  "NEXT.JS",
  "PRISMA ORM",
  "DOCKER",
  "AWS S3",
  "SQL SERVER",
  "TYPESCRIPT",
];

export function TechStackSection() {
  const { setSceneFocus } = useScene();

  return (
    <section className="relative py-24 md:py-36 overflow-hidden" id="tech-stack">
      {/* Chapter Header */}
      <div className="px-5 md:px-10 max-w-[1520px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-b hairline pb-8 mb-10 items-end">
          <span
            aria-hidden="true"
            className="font-display text-[5.5rem] md:text-[8.5rem] font-bold leading-none text-white/[0.06] select-none lg:col-span-3"
            data-chapter-num
          >
            05
          </span>
          <div className="lg:col-span-9 space-y-2" data-reveal>
            <span className="font-code-md text-[11px] uppercase tracking-[0.16em] text-primary">
              {"// Technical Skills"}
            </span>
            <h2 className="font-display font-bold tracking-[-0.035em] leading-[0.98] text-on-surface text-[clamp(2.2rem,5vw,4.4rem)]">
              Technical Stack
              <br />
              <span className="text-on-surface-variant font-normal">
                Matrix
              </span>
            </h2>
          </div>
        </div>
      </div>

      {/* Kinetic Typography Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="border-t border-b hairline py-5 mb-14 overflow-hidden select-none bg-white/[0.01]"
      >
        <div className="marquee-track gap-12 items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className={`font-display text-3xl md:text-5xl font-bold tracking-[-0.03em] whitespace-nowrap px-4 ${
                idx % 3 === 0
                  ? "text-on-surface"
                  : idx % 3 === 1
                    ? "text-stroke-subtle"
                    : "text-primary/80"
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Clean Typographic Ledger (Hairline Grid, Zero Heavy Card Boxes) */}
      <div className="px-5 md:px-10 max-w-[1520px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-14">
          {TECH_STACK_GROUPS.map((group, idx) => {
            const accentHex =
              group.accent === "secondary"
                ? "#4cd7f6"
                : group.accent === "tertiary"
                  ? "#ffb95f"
                  : "#4edea3";
            const accentClass =
              group.accent === "secondary"
                ? "text-secondary"
                : group.accent === "tertiary"
                  ? "text-tertiary"
                  : "text-primary";

            return (
              <div
                key={group.title}
                className="space-y-4 group"
                data-reveal
                onMouseEnter={() => setSceneFocus(idx, accentHex)}
                onMouseLeave={() => setSceneFocus(-1, null)}
              >
                <div className="flex items-center justify-between border-b hairline pb-3">
                  <div className={`flex items-center gap-2 font-code-md text-xs uppercase tracking-wider ${accentClass}`}>
                    <span className="material-symbols-outlined text-base">
                      {group.icon}
                    </span>
                    <span>{group.title}</span>
                  </div>
                  <span className="font-code-md text-[10px] text-on-surface-variant/60">
                    {group.index}
                  </span>
                </div>

                <ul className="divide-y hairline">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="py-3 flex items-baseline justify-between gap-4 text-body-sm"
                    >
                      <span className="text-on-surface group-hover:text-white transition-colors">
                        {item.name}
                      </span>
                      <span
                        className={`font-code-md text-[11px] uppercase tracking-wider shrink-0 ${accentClass} opacity-80`}
                      >
                        {item.note}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
