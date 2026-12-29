"use client";

import { Copy, Download } from "lucide-react";
import { usePortfolio } from "@/components/PortfolioContext";
import { useScene } from "@/components/SceneContext";
import { PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const { copyToClipboard } = usePortfolio();
  const { openPlanetPanel } = useScene();

  return (
    <section className="space-y-8" id="hero">
      <div className="space-y-2 border-b border-white/12 pb-6">
        <div className="font-code-md text-[11px] uppercase tracking-[0.16em] text-neutral-400">
          00 / Sun · Profile &amp; Resume
        </div>
        <h2 className="font-display text-4xl md:text-5xl font-bold tracking-[-0.035em] text-white leading-[0.95]">
          Sumit Sirohi
        </h2>
        <p className="font-code-md text-xs uppercase tracking-[0.12em] text-neutral-300 pt-1">
          {PROFILE.headlineRole}
        </p>
      </div>

      <p className="text-[15px] text-neutral-300 leading-relaxed max-w-4xl">
        {PROFILE.intro} Currently Technical Lead at{" "}
        <strong className="text-white font-semibold">Stratisca</strong>,
        shipping an autonomous product catalogue platform with Next.js, Prisma,
        and PostgreSQL.
      </p>

      {/* Primary Actions */}
      <div className="flex flex-wrap items-center gap-2.5">
        <a
          className="px-5 py-2.5 rounded-full bg-white text-black font-code-md text-[11px] font-semibold uppercase tracking-wider hover:bg-neutral-200 transition-all flex items-center gap-1.5 shadow-[0_0_22px_rgba(255,255,255,0.35)]"
          href={PROFILE.resumePath}
          download={PROFILE.resumeFilename}
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download Resume.pdf</span>
        </a>

        <button
          className="px-5 py-2.5 rounded-full border border-white/25 bg-black text-white font-code-md text-[11px] uppercase tracking-wider hover:border-white transition-colors cursor-pointer"
          onClick={() => openPlanetPanel("projects")}
          type="button"
        >
          Go to Earth · Projects →
        </button>

        <button
          className="px-4 py-2.5 rounded-full border border-white/15 bg-black text-neutral-300 font-code-md text-[11px] hover:text-white hover:border-white/40 transition-colors cursor-pointer flex items-center gap-1.5"
          onClick={() =>
            copyToClipboard(PROFILE.email, "Email copied to clipboard!")
          }
          type="button"
        >
          <Copy className="w-3.5 h-3.5" />
          <span>{PROFILE.email}</span>
        </button>
      </div>

      {/* Verified Facts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 border-t border-white/12 pt-6">
        {PROFILE.quickFacts.map((fact) => (
          <div key={fact.label} className="space-y-0.5">
            <div className="font-code-md text-[10px] tracking-[0.16em] text-neutral-500">
              {fact.label}
            </div>
            <div className="font-display text-xl font-semibold text-white">
              {fact.value}
            </div>
            <div className="font-code-md text-[11px] text-neutral-400">
              {fact.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Core Stack */}
      <div className="space-y-3 border-t border-white/12 pt-6">
        <div className="font-code-md text-[10px] uppercase tracking-[0.16em] text-neutral-500">
          Core Stack
        </div>
        <div className="flex flex-wrap gap-2">
          {PROFILE.coreStackPills.map((pill) => (
            <span
              key={pill}
              className="px-2.5 py-1 border border-white/12 bg-[#0a0a0a] font-code-md text-[11px] text-neutral-200"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>

      {/* Social Links */}
      <div className="flex flex-wrap items-center gap-6 border-t border-white/12 pt-6 font-code-md text-[11px] uppercase tracking-[0.14em]">
        <a
          className="text-neutral-300 hover:text-white transition-colors"
          href={PROFILE.linkedin}
          rel="noopener noreferrer"
          target="_blank"
        >
          LinkedIn ↗
        </a>
        <a
          className="text-neutral-300 hover:text-white transition-colors"
          href={PROFILE.github}
          rel="noopener noreferrer"
          target="_blank"
        >
          GitHub ↗
        </a>
        <a
          className="text-neutral-300 hover:text-white transition-colors"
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
