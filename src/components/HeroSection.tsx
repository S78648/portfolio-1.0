"use client";

import { usePortfolio } from "@/components/PortfolioContext";
import { useScene } from "@/components/SceneContext";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const { copyToClipboard } = usePortfolio();
  const {
    navigateToChapter,
    viewMode,
    triggerImpulse,
    interactMode,
    toggleInteractMode,
  } = useScene();

  return (
    <section
      className="relative min-h-[100svh] flex flex-col justify-between pt-28 pb-10 px-5 md:px-10 max-w-[1520px] mx-auto"
      id="hero"
    >
      {/* Top Meta Row */}
      <div
        className="flex flex-wrap items-center justify-between gap-4 border-b hairline pb-4"
        data-hero-reveal
      >
        <div className="flex flex-wrap items-center gap-3 font-code-md text-[11px] uppercase tracking-[0.14em]">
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

        <button
          className="font-code-md text-[11px] uppercase tracking-[0.14em] text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1.5 cursor-pointer"
          data-cursor="DRAG"
          onClick={() => {
            triggerImpulse("#4edea3");
            toggleInteractMode();
          }}
          type="button"
        >
          <span className="material-symbols-outlined text-sm text-primary">
            {interactMode ? "lock_open" : "3d_rotation"}
          </span>
          <span>
            {interactMode ? "Drag scene · Scroll paused" : "Inspect 3D Core"}
          </span>
        </button>
      </div>

      {/* Main Oversized Editorial Title + Asymmetric Narrative */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-end my-auto py-12 md:py-16">
        <div className="lg:col-span-8 space-y-6">
          <div data-hero-reveal>
            <h1 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-on-surface text-[clamp(3.6rem,11.5vw,9.8rem)]">
              <span className="block">Sumit</span>
              <span className="block text-stroke-subtle hover:text-on-surface transition-colors duration-500">
                Sirohi
              </span>
            </h1>
          </div>

          <p
            className="font-display text-xl sm:text-2xl md:text-[1.75rem] text-primary tracking-[-0.02em] max-w-2xl"
            data-hero-reveal
          >
            {PROFILE.headlineRole}
          </p>

          <p
            className="text-body-lg text-on-surface-variant max-w-xl leading-relaxed"
            data-hero-reveal
          >
            {PROFILE.intro} Currently Technical Lead at{" "}
            <strong className="text-on-surface font-medium">Stratisca</strong>,
            shipping an autonomous product catalogue platform with Next.js,
            Prisma, and PostgreSQL.
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2" data-hero-reveal>
            <a
              className="group px-6 py-3 rounded-full bg-primary text-[#070a10] font-code-md text-xs font-semibold uppercase tracking-wider hover:bg-primary-fixed transition-all flex items-center gap-2 active:scale-95"
              data-cursor="EXPLORE"
              data-magnetic="true"
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                navigateToChapter("projects");
              }}
            >
              <span>View Experience &amp; Projects</span>
              <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </a>

            <button
              className="px-4 py-3 rounded-full border border-white/15 bg-white/[0.03] hover:border-primary/50 text-on-surface font-code-md text-xs flex items-center gap-2 transition-colors cursor-pointer"
              data-cursor="COPY"
              onClick={() => {
                triggerImpulse("#4edea3");
                copyToClipboard(PROFILE.email, "Email copied to clipboard!");
              }}
              type="button"
            >
              <span className="material-symbols-outlined text-sm text-primary">
                mail
              </span>
              <span className="hidden sm:inline">{PROFILE.email}</span>
              <span className="sm:hidden">Copy Email</span>
            </button>
          </div>
        </div>

        {/* Right Side: Social Coordinates + Core Stack Strip (leaves open space for 3D monolith) */}
        <div
          className="lg:col-span-4 lg:pl-8 space-y-6 lg:text-right"
          data-hero-reveal
        >
          <div className="flex flex-wrap lg:justify-end gap-2">
            {PROFILE.coreStackPills.map((pill) => (
              <span
                key={pill}
                className="font-code-md text-[11px] uppercase tracking-wider text-on-surface-variant border-b border-white/15 pb-0.5 hover:text-primary hover:border-primary transition-colors"
              >
                {pill}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap lg:justify-end items-center gap-4 pt-2 font-code-md text-xs uppercase tracking-wider">
            <a
              className="text-secondary hover:text-on-surface transition-colors flex items-center gap-1"
              href={PROFILE.linkedin}
              rel="noopener noreferrer"
              target="_blank"
            >
              LinkedIn <span className="text-[10px]">↗</span>
            </a>
            <a
              className="text-primary hover:text-on-surface transition-colors flex items-center gap-1"
              href={PROFILE.github}
              rel="noopener noreferrer"
              target="_blank"
            >
              GitHub <span className="text-[10px]">↗</span>
            </a>
            <a
              className="text-tertiary hover:text-on-surface transition-colors flex items-center gap-1"
              href={PROFILE.hackerrank}
              rel="noopener noreferrer"
              target="_blank"
            >
              HackerRank <span className="text-[10px]">↗</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Verified Facts Hairline Bar + Scroll Cue */}
      <div
        className="grid grid-cols-2 lg:grid-cols-5 gap-6 border-t hairline pt-5 items-end xl:pr-56"
        data-hero-reveal
      >
        {PROFILE.quickFacts.map((fact) => (
          <div key={fact.label}>
            <div className="font-code-md text-[10px] tracking-[0.16em] text-on-surface-variant/75">
              {fact.label}
            </div>
            <div className="font-display text-xl md:text-2xl font-semibold text-on-surface mt-0.5">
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

        <a
          className="hidden lg:flex items-center justify-end gap-2 font-code-md text-[11px] uppercase tracking-[0.16em] text-on-surface-variant hover:text-primary transition-colors"
          href="#approach"
          onClick={(e) => {
            e.preventDefault();
            navigateToChapter("approach");
          }}
        >
          <span>
            {viewMode === "orbit" ? "Spin ring to explore" : "Scroll to explore"}
          </span>
          <span className="material-symbols-outlined text-base animate-bounce">
            {viewMode === "orbit" ? "arrow_forward" : "arrow_downward"}
          </span>
        </a>
      </div>
    </section>
  );
}
