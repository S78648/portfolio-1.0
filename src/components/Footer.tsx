"use client";

import { PROFILE } from "@/data/portfolio";
import { useScene } from "@/components/SceneContext";

export function Footer() {
  const { navigateToChapter } = useScene();

  return (
    <footer className="w-full border-t border-white/12 mt-10 pt-6 pb-2">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 font-code-md text-[10px] uppercase tracking-wider text-neutral-500">
        <span>
          © 2026 {PROFILE.name} · Backend &amp; Full-Stack AI Engineer
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <a
            className="hover:text-white transition-colors"
            href={PROFILE.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
          </a>
          <a
            className="hover:text-white transition-colors"
            href={PROFILE.linkedin}
            rel="noopener noreferrer"
            target="_blank"
          >
            LinkedIn
          </a>
          <a
            className="hover:text-white transition-colors"
            href={PROFILE.hackerrank}
            rel="noopener noreferrer"
            target="_blank"
          >
            HackerRank
          </a>
          <a
            className="hover:text-white transition-colors"
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
          >
            Resume.pdf
          </a>
          <button
            className="hover:text-white transition-colors cursor-pointer"
            onClick={() => navigateToChapter("projects")}
            type="button"
          >
            Earth
          </button>
        </div>
      </div>
    </footer>
  );
}
