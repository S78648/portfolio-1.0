"use client";

import { CERTIFICATIONS, CREDENTIALS } from "@/data/portfolio";
import { useScene } from "@/components/SceneContext";

export function CredentialsSection() {
  const { setSceneFocus } = useScene();

  return (
    <section
      className="relative px-5 md:px-10 max-w-[1520px] mx-auto py-24 md:py-36"
      id="credentials"
    >
      {/* Chapter Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-b hairline pb-8 mb-12 items-end">
        <span
          aria-hidden="true"
          className="font-display text-[5.5rem] md:text-[8.5rem] font-bold leading-none text-white/[0.06] select-none lg:col-span-3"
          data-chapter-num
        >
          06
        </span>
        <div className="lg:col-span-9 flex flex-col md:flex-row md:items-end justify-between gap-4" data-reveal>
          <div className="space-y-2">
            <span className="font-code-md text-[11px] uppercase tracking-[0.16em] text-primary">
              {"// Education, Achievements & Certifications"}
            </span>
            <h2 className="font-display font-bold tracking-[-0.035em] leading-[0.98] text-on-surface text-[clamp(2.2rem,5vw,4.4rem)]">
              Credentials &amp;
              <br />
              <span className="text-on-surface-variant font-normal">
                Foundations
              </span>
            </h2>
          </div>
          <span className="font-code-md text-[11px] uppercase tracking-wider text-on-surface-variant">
            Verified from resume
          </span>
        </div>
      </div>

      {/* Asymmetric Hairline Credentials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-b hairline divide-y md:divide-y-0 md:divide-x hairline">
        {CREDENTIALS.map((cred, idx) => {
          const accentClass =
            cred.accent === "secondary"
              ? "text-secondary"
              : cred.accent === "tertiary"
                ? "text-tertiary"
                : "text-primary";
          const hex =
            cred.accent === "secondary"
              ? "#4cd7f6"
              : cred.accent === "tertiary"
                ? "#ffb95f"
                : "#4edea3";

          return (
            <div
              key={cred.title}
              className="py-10 md:py-12 md:px-8 first:md:pl-0 last:md:pr-0 space-y-4 interactive-surface group"
              data-reveal
              onMouseEnter={() => setSceneFocus(idx, hex)}
              onMouseLeave={() => setSceneFocus(-1, null)}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`material-symbols-outlined text-3xl ${accentClass}`}
                >
                  {cred.icon}
                </span>
                <span className="font-code-md text-[11px] text-on-surface-variant/60">
                  {cred.index}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-on-surface tracking-[-0.02em]">
                {cred.title}
              </h3>
              <p className="text-body-sm text-on-surface-variant leading-relaxed">
                {cred.org}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-2 font-code-md text-[11px] uppercase tracking-wider pt-2">
                <span className={accentClass}>{cred.meta}</span>
                {cred.href && (
                  <a
                    className="text-primary hover:underline"
                    href={cred.href}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {cred.hrefLabel}
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Certifications Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x hairline border-b hairline">
        {CERTIFICATIONS.map((cert) => {
          const accentClass =
            cert.accent === "secondary" ? "text-secondary" : "text-primary";
          return (
            <div
              key={cert.title}
              className="py-7 md:px-8 first:md:pl-0 last:md:pr-0 flex items-center justify-between gap-4"
              data-reveal
            >
              <div className="flex items-center gap-4">
                <span
                  className={`material-symbols-outlined text-2xl ${accentClass}`}
                >
                  {cert.icon}
                </span>
                <div>
                  <h4 className="font-display text-lg font-semibold text-on-surface">
                    {cert.title}
                  </h4>
                  <p className="font-code-md text-xs text-on-surface-variant">
                    {cert.meta}
                  </p>
                </div>
              </div>
              <span className="font-code-md text-[10px] uppercase tracking-[0.16em] text-on-surface-variant/60">
                CERT
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
