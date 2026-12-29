"use client";

import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section className="space-y-8" id="experience">
      <div className="space-y-2 border-b border-white/12 pb-6">
        <div className="font-code-md text-[11px] uppercase tracking-[0.16em] text-neutral-400">
          02 / Venus · Work History
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-white leading-tight">
          Work History &amp; Engineering Roles
        </h2>
      </div>

      <div className="divide-y divide-white/12 border-b border-white/12">
        {EXPERIENCES.map((exp) => (
          <article key={exp.id} className="py-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-code-md text-[11px] text-neutral-500">
                    {exp.index}
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                    {exp.company}
                  </h3>
                  <span
                    className={`font-code-md text-[9px] uppercase tracking-[0.16em] px-2 py-0.5 border ${
                      exp.badge === "CURRENT"
                        ? "bg-white text-black border-white font-semibold"
                        : "text-neutral-400 border-white/20"
                    }`}
                  >
                    {exp.badge}
                  </span>
                </div>
                <div className="font-code-md text-xs text-neutral-300">
                  {exp.role}
                </div>
              </div>
              <span className="font-code-md text-[11px] text-neutral-400 shrink-0">
                {exp.period}
              </span>
            </div>

            <p className="text-[15px] text-neutral-300 leading-relaxed">
              {exp.summary}
            </p>

            <ul className="space-y-3 text-sm text-neutral-400">
              {exp.highlights.map((h) => (
                <li
                  key={h.label}
                  className="border-l border-white/20 pl-3.5 space-y-0.5"
                >
                  <span className="text-white font-medium">{h.label}:</span>{" "}
                  <span className="leading-relaxed">{h.text}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-1">
              {exp.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 border border-white/12 bg-[#0a0a0a] font-code-md text-[10px] uppercase tracking-wider text-neutral-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
