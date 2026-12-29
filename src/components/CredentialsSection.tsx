"use client";

import { Award, GraduationCap, Trophy } from "lucide-react";
import { CERTIFICATIONS, CREDENTIALS } from "@/data/portfolio";

const CRED_ICONS: Record<string, typeof GraduationCap> = {
  school: GraduationCap,
  workspace_premium: Award,
  military_tech: Trophy,
};

export function CredentialsSection() {
  return (
    <section className="space-y-8" id="credentials">
      <div className="space-y-2 border-b border-white/12 pb-6">
        <div className="font-code-md text-[11px] uppercase tracking-[0.16em] text-neutral-400">
          06 / Saturn · Education &amp; Certifications
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-white leading-tight">
          Credentials &amp; Foundations
        </h2>
      </div>

      <div className="divide-y divide-white/12 border-b border-white/12">
        {CREDENTIALS.map((cred) => {
          const IconComp = CRED_ICONS[cred.icon] ?? Award;
          return (
          <div key={cred.title} className="py-6 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <IconComp className="w-4 h-4 text-white shrink-0" />
                <h3 className="font-display text-xl font-semibold text-white">
                  {cred.title}
                </h3>
              </div>
              <span className="font-code-md text-[10px] text-neutral-500">
                {cred.index}
              </span>
            </div>
            <p className="text-sm text-neutral-300 leading-relaxed pl-8">
              {cred.org}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 pl-8 font-code-md text-[11px] uppercase tracking-wider text-neutral-400">
              <span>{cred.meta}</span>
              {cred.href && (
                <a
                  className="text-white hover:underline"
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.title}
            className="p-4 border border-white/12 bg-[#0a0a0a] flex items-center justify-between gap-3"
          >
            <div>
              <h4 className="font-display text-base font-semibold text-white">
                {cert.title}
              </h4>
              <p className="font-code-md text-[11px] text-neutral-400">
                {cert.meta}
              </p>
            </div>
            <span className="font-code-md text-[10px] uppercase tracking-wider text-neutral-500">
              CERT
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
