"use client";

import { usePortfolio } from "@/components/PortfolioContext";
import { useScene } from "@/components/SceneContext";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const { copyToClipboard } = usePortfolio();
  const { openPlanetPanel, triggerImpulse } = useScene();

  return (
    <section className="py-8 md:py-10 space-y-8" id="hero">
      <div className="flex flex-wrap items-center gap-3 font-code-md text-[11px] uppercase tracking-[0.14em] border-b hairline pb-4">
        <span className="inline-flex items-center gap-2 text-primary">
          <span className="relative flex h-2 w-2">
            <span className="ping-slow absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          Backend &amp; Full-Stack AI Roles
        </span>
        <span className="text-white/20">/</span>
        <span className="text-secondary inline-flex items-center gap-1">
          <span className="material-symbols-outlined text-xs">verified</span>
          GATE 2022 Qualified (CS/IT)
        </span>
      </div>

      <div className="space-y-4">
        <h1 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-on-surface text-[clamp(2.8rem,6vw,5.2rem)]">
          Sumit <span className="text-stroke-subtle">Sirohi</span>
        </h1>
        <p className="font-display text-xl md:text-2xl text-primary tracking-[-0.02em]">
          {PROFILE.headlineRole}
        </p>
        <p className="text-body-lg text-on-surface-variant leading-relaxed">
          {PROFILE.intro} Currently Technical Lead at{" "}
          <strong className="text-on-surface font-medium">Stratisca</strong>,
          shipping an autonomous product catalogue platform with Next.js,
          Prisma, and PostgreSQL.
        </p>
      </div>

      {/* Primary Actions */}
      <div className="flex flex-wrap items-center gap-3">
        <a
          className="px-5 py-2.5 rounded-full bg-primary text-[#02050c] font-code-md text-xs font-semibold uppercase tracking-wider hover:bg-primary-fixed transition-all flex items-center gap-2 active:scale-95"
          href={PROFILE.resumePath}
          download={PROFILE.resumeFilename}
        >
          <span className="material-symbols-outlined text-sm">download</span>
          <span>Download Resume.pdf</span>
        </a>

        <button
          className="px-5 py-2.5 rounded-full border border-secondary/40 bg-secondary/10 text-secondary font-code-md text-xs uppercase tracking-wider hover:bg-secondary/20 transition-colors flex items-center gap-2 cursor-pointer"
          onClick={() => openPlanetPanel("projects")}
          type="button"
        >
          <span className="w-2 h-2 rounded-full bg-secondary" />
          <span>Fly to Earth · Projects</span>
        </button>

        <button
          className="px-4 py-2.5 rounded-full border border-white/15 bg-white/[0.03] hover:border-primary/50 text-on-surface font-code-md text-xs flex items-center gap-2 transition-colors cursor-pointer"
          onClick={() => {
            triggerImpulse("#4edea3");
            copyToClipboard(PROFILE.email, "Email copied to clipboard!");
          }}
          type="button"
        >
          <span className="material-symbols-outlined text-sm text-primary">
            mail
          </span>
          <span>{PROFILE.email}</span>
        </button>
      </div>

      {/* Core Stack Pills */}
      <div className="flex flex-wrap gap-x-4 gap-y-2 border-t hairline pt-6">
        {PROFILE.coreStackPills.map((pill) => (
          <span
            key={pill}
            className="font-code-md text-[11px] uppercase tracking-wider text-on-surface-variant"
          >
            {pill}
          </span>
        ))}
      </div>

      {/* Verified Quick Facts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t hairline pt-6">
        {PROFILE.quickFacts.map((fact) => (
          <div key={fact.label}>
            <div className="font-code-md text-[10px] tracking-[0.16em] text-on-surface-variant/75">
              {fact.label}
            </div>
            <div className="font-display text-xl font-semibold text-on-surface mt-0.5">
              {fact.value}
            </div>
            <div
              className={`font-code-md text-[11px] ${
                fact.accent === "secondary"
                  ? "text-secondary"
                  : fact.accent === "tertiary"
                    ? "text-tertiary"
                    : "text-primary"
              }`}
            >
              {fact.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Social Links */}
      <div className="flex flex-wrap items-center gap-5 border-t hairline pt-6 font-code-md text-xs uppercase tracking-wider">
        <a
          className="text-secondary hover:text-on-surface transition-colors"
          href={PROFILE.linkedin}
          rel="noopener noreferrer"
          target="_blank"
        >
          LinkedIn ↗
        </a>
        <a
          className="text-primary hover:text-on-surface transition-colors"
          href={PROFILE.github}
          rel="noopener noreferrer"
          target="_blank"
        >
          GitHub ↗
        </a>
        <a
          className="text-tertiary hover:text-on-surface transition-colors"
          href={PROFILE.hackerrank}
          rel="noopener noreferrer"
          target="_blank"
        >
          HackerRank ↗
        </a>
      </div>
    </section>
  );
}
