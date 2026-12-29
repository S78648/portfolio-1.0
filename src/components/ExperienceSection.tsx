"use client";

import { EXPERIENCES } from "@/data/portfolio";
import { useScene } from "@/components/SceneContext";

const ACCENT_HEX = {
  primary: "#4edea3",
  secondary: "#4cd7f6",
  tertiary: "#ffb95f",
} as const;

export function ExperienceSection() {
  const { setSceneFocus, triggerImpulse } = useScene();

  return (
    <section
      className="relative px-5 md:px-10 max-w-[1520px] mx-auto py-24 md:py-36"
      id="experience"
    >
      {/* Chapter Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-b hairline pb-8 mb-6 items-end">
        <span
          aria-hidden="true"
          className="font-display text-[5.5rem] md:text-[8.5rem] font-bold leading-none text-white/[0.06] select-none lg:col-span-3"
          data-chapter-num
        >
          02
        </span>
        <div className="lg:col-span-9 space-y-2" data-reveal>
          <span className="font-code-md text-[11px] uppercase tracking-[0.16em] text-primary">
            {"// Professional Experience"}
          </span>
          <h2 className="font-display font-bold tracking-[-0.035em] leading-[0.98] text-on-surface text-[clamp(2.2rem,5vw,4.4rem)]">
            Work History &amp;
            <br />
            <span className="text-on-surface-variant font-normal">
              Engineering Roles
            </span>
          </h2>
        </div>
      </div>

      {/* Editorial Full-Width Timeline Rows */}
      <div className="divide-y hairline border-b hairline">
        {EXPERIENCES.map((exp, idx) => {
          const accentClass =
            exp.accent === "secondary"
              ? "text-secondary"
              : exp.accent === "tertiary"
                ? "text-tertiary"
                : "text-primary";

          return (
            <article
              key={exp.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12 md:py-16 interactive-surface px-2 md:px-4 -mx-2 md:-mx-4 group"
              data-reveal
              onMouseEnter={() => setSceneFocus(idx, ACCENT_HEX[exp.accent])}
              onMouseLeave={() => setSceneFocus(-1, null)}
              onClick={() => triggerImpulse(ACCENT_HEX[exp.accent])}
            >
              {/* Left Index & Period */}
              <div className="lg:col-span-3 space-y-3">
                <div className="flex items-center gap-3">
                  <span className={`font-code-md text-xs ${accentClass}`}>
                    {exp.index}
                  </span>
                  <span
                    className={`font-code-md text-[10px] uppercase tracking-[0.16em] px-2 py-0.5 rounded-full border ${
                      exp.badge === "CURRENT"
                        ? "border-primary/40 text-primary bg-primary/10"
                        : "border-white/15 text-on-surface-variant"
                    }`}
                  >
                    {exp.badge}
                  </span>
                </div>
                <div className="font-code-md text-xs text-on-surface-variant flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-sm opacity-70">
                    calendar_month
                  </span>
                  <span>{exp.period}</span>
                </div>
                <div className="pt-2 space-y-1.5 hidden lg:block">
                  {exp.meta.map((m) => (
                    <div
                      key={m.label}
                      className="font-code-md text-[11px] text-on-surface-variant flex items-center justify-between border-t hairline pt-1.5 max-w-[240px]"
                    >
                      <span>{m.label}</span>
                      <span
                        className={
                          m.accent === "secondary"
                            ? "text-secondary"
                            : m.accent === "tertiary"
                              ? "text-tertiary"
                              : "text-primary"
                        }
                      >
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Content Column */}
              <div className="lg:col-span-9 space-y-6">
                <div className="space-y-1.5">
                  <h3 className="font-display text-3xl md:text-4xl font-bold text-on-surface tracking-[-0.025em] group-hover:text-primary transition-colors">
                    {exp.company}
                  </h3>
                  <div className={`font-code-md text-xs md:text-sm ${accentClass}`}>
                    {exp.role}
                  </div>
                </div>

                <p className="text-body-lg text-on-surface-variant max-w-3xl leading-relaxed">
                  {exp.summary}
                </p>

                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-body-sm text-on-surface-variant">
                  {exp.highlights.map((h) => (
                    <li
                      key={h.label}
                      className="border-l border-white/15 pl-4 space-y-1 group-hover:border-primary/40 transition-colors"
                    >
                      <div className="font-code-md text-[11px] uppercase tracking-wider text-on-surface">
                        {h.label}
                      </div>
                      <p className="leading-relaxed">{h.text}</p>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-2 font-code-md text-[11px] uppercase tracking-wider text-on-surface-variant/80">
                  {exp.stack.map((tech) => (
                    <span key={tech} className="inline-flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-current opacity-50" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
