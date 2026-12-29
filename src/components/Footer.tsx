"use client";

import { PROFILE } from "@/data/portfolio";
import { useScene } from "@/components/SceneContext";

export function Footer() {
  const { navigateToChapter } = useScene();

  return (
    <footer className="relative z-10 w-full border-t hairline mt-12">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-5 md:px-10 py-8 max-w-[1520px] mx-auto gap-4">
        <div className="font-code-md text-[11px] uppercase tracking-wider text-on-surface-variant text-center md:text-left">
          © 2026 {PROFILE.name} · Backend Engineer &amp; Full-Stack AI Engineer
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 font-code-md text-[11px] uppercase tracking-wider">
          <a
            className="text-on-surface-variant hover:text-primary transition-colors"
            href={PROFILE.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors"
            href={PROFILE.linkedin}
            rel="noopener noreferrer"
            target="_blank"
          >
            LinkedIn
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors"
            href={PROFILE.hackerrank}
            rel="noopener noreferrer"
            target="_blank"
          >
            HackerRank
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors"
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
          >
            Resume.pdf
          </a>
          <a
            className="text-on-surface-variant hover:text-primary transition-colors"
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              navigateToChapter("projects");
            }}
          >
            Projects
          </a>
          <span className="inline-flex items-center gap-1.5 text-primary font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-dot" />
            {PROFILE.status}
          </span>
        </div>
      </div>
    </footer>
  );
}
