export function Footer() {
  return (
    <footer className="relative z-10 w-full bg-surface-container-lowest dark:bg-surface-container-lowest border-t border-outline-variant/20 dark:border-outline-variant/20 mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-4 md:px-space-xl py-space-lg max-w-[1360px] mx-auto gap-space-md">
        <div className="text-code-md font-code-md text-on-surface-variant text-center md:text-left">
          <span>
            © 2026 Sumit Sirohi · Backend Engineer &amp; Full-Stack AI Engineer
          </span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6">
          <a
            className="text-on-surface-variant font-code-md text-code-md hover:text-primary transition-colors duration-150"
            href="https://github.com/S78648"
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
          </a>
          <a
            className="text-on-surface-variant font-code-md text-code-md hover:text-primary transition-colors duration-150"
            href="https://www.linkedin.com/in/sumit-sirohi-49458b14b/"
            rel="noopener noreferrer"
            target="_blank"
          >
            LinkedIn
          </a>
          <a
            className="text-on-surface-variant font-code-md text-code-md hover:text-primary transition-colors duration-150"
            href="https://www.hackerrank.com/profile/Sumit_Sirohi"
            rel="noopener noreferrer"
            target="_blank"
          >
            HackerRank
          </a>
          <a
            className="text-on-surface-variant font-code-md text-code-md hover:text-primary transition-colors duration-150"
            href="/Sumit_Oct_2026_Resume_Latest.pdf"
            download="Sumit_Sirohi_Resume.pdf"
          >
            Resume.pdf
          </a>
          <a
            className="text-on-surface-variant font-code-md text-code-md hover:text-primary transition-colors duration-150"
            href="#projects"
          >
            Projects
          </a>
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface-container border border-outline-variant/30">
            <span className="w-2 h-2 rounded-full bg-primary pulse-dot"></span>
            <span className="text-primary font-code-md text-code-md font-semibold">
              Open to Roles
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
