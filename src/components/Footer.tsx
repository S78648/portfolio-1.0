"use client";

import { usePortfolio } from "@/components/PortfolioContext";

export function Footer() {
  const { triggerMetricsInspector } = usePortfolio();

  return (
    <footer className="w-full bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-outline-variant/20 dark:border-outline-variant/20 mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-space-xl py-space-lg max-w-[1360px] mx-auto gap-space-md">
        {/* Brand & Distributed Locks Tagline */}
        <div className="text-code-md font-code-md text-on-surface-variant dark:text-on-surface-variant text-center md:text-left">
          <span>
            © 2026 Sumit Sirohi · Java Backend Architecture · All distributed
            locks verified
          </span>
        </div>
        {/* Footer Telemetry & Links */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          <a
            className="text-on-surface-variant dark:text-on-surface-variant font-code-md text-code-md hover:text-primary transition-colors duration-150"
            href="https://github.com/S78648"
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
          </a>
          <a
            className="text-on-surface-variant dark:text-on-surface-variant font-code-md text-code-md hover:text-primary transition-colors duration-150"
            href="https://www.linkedin.com/in/sumit-sirohi-49458b14b/"
            rel="noopener noreferrer"
            target="_blank"
          >
            LinkedIn
          </a>
          <a
            className="text-on-surface-variant dark:text-on-surface-variant font-code-md text-code-md hover:text-primary transition-colors duration-150"
            href="#projects"
          >
            Architecture RFCs
          </a>
          <button
            className="text-on-surface-variant dark:text-on-surface-variant font-code-md text-code-md hover:text-secondary transition-colors cursor-pointer"
            onClick={triggerMetricsInspector}
            type="button"
          >
            PGPool Telemetry
          </button>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container border border-outline-variant/30">
            <span className="w-2 h-2 rounded-full bg-primary pulse-dot"></span>
            <span className="text-primary dark:text-primary font-code-md text-code-md font-semibold">
              Status: 200 OK
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
