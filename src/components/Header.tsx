"use client";

import { usePortfolio } from "@/components/PortfolioContext";

export function Header() {
  const { triggerMetricsInspector } = usePortfolio();

  return (
    <header className="sticky top-0 w-full z-50 bg-surface/90 dark:bg-surface/90 backdrop-blur-md border-b border-outline-variant/30 dark:border-outline-variant/30 transition-all duration-200">
      <div className="flex justify-between items-center w-full px-space-xl max-w-[1360px] mx-auto h-16">
        {/* Brand & CLI Indicator with active typing prompt */}
        <div className="flex items-center gap-space-md">
          <a
            className="text-code-lg font-code-lg font-semibold text-primary dark:text-primary tracking-wide flex items-center gap-space-xs group"
            href="#hero"
          >
            <span className="text-on-surface-variant font-code-md">&gt;</span>
            <span className="group-hover:text-primary-fixed transition-colors">
              sumit.sirohi:~/backend-runtime
            </span>
            <span className="w-2 h-4 bg-primary inline-block cursor-blink ml-0.5"></span>
          </a>
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/25 relative">
            <span className="relative flex h-2 w-2">
              <span className="ping-slow absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-label-sm font-label-sm text-primary uppercase">
              sys:200 OK
            </span>
          </div>
        </div>

        {/* Navigation Links with smooth scroll indicators */}
        <nav className="hidden lg:flex items-center gap-6">
          <a
            className="nav-link text-primary dark:text-primary font-label-md text-label-md border-b-2 border-primary pb-1 transition-all duration-150"
            href="#hero"
          >
            Architecture
          </a>
          <a
            className="nav-link text-on-surface-variant dark:text-on-surface-variant font-label-md text-label-md hover:text-on-surface hover:border-b-2 hover:border-outline-variant/50 pb-1 transition-all duration-150"
            href="#projects"
          >
            Systems &amp; Case Studies
          </a>
          <a
            className="nav-link text-on-surface-variant dark:text-on-surface-variant font-label-md text-label-md hover:text-on-surface hover:border-b-2 hover:border-outline-variant/50 pb-1 transition-all duration-150"
            href="#system-design"
          >
            Stack Telemetry
          </a>
          <a
            className="nav-link text-on-surface-variant dark:text-on-surface-variant font-label-md text-label-md hover:text-on-surface hover:border-b-2 hover:border-outline-variant/50 pb-1 transition-all duration-150"
            href="#contact"
          >
            Dispatch RPC
          </a>
        </nav>

        {/* Trailing Action Buttons */}
        <div className="flex items-center gap-space-sm">
          <button
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded border border-outline-variant/40 bg-surface-container-low hover:border-secondary hover:bg-surface-container text-secondary font-code-md text-code-md transition-all duration-200 active:scale-95 cursor-pointer"
            onClick={triggerMetricsInspector}
            type="button"
          >
            <span className="material-symbols-outlined text-sm">hub</span>
            <span>JVM Metrics</span>
          </button>
          <a
            className="flex items-center gap-1.5 px-4 py-1.5 rounded bg-primary-container text-on-primary-container font-label-md text-label-md font-semibold hover:bg-primary hover:shadow-[0_0_15px_rgba(78,222,163,0.3)] transition-all duration-200 shadow-sm active:scale-95"
            href="/Sumit_Oct_2026_Resume_Latest.pdf"
            download="Sumit_Sirohi_Resume.pdf"
            aria-label="Download Sumit Sirohi resume"
          >
            <span className="material-symbols-outlined text-sm">download</span>
            <span>Resume.bin</span>
          </a>
        </div>
      </div>
    </header>
  );
}
