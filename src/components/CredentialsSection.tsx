export function CredentialsSection() {
  return (
    <section className="space-y-8" id="credentials">
      <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
        <div>
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
            {"// Education, Achievements & Certifications"}
          </span>
          <h2 className="text-headline-lg font-headline-lg text-on-surface">
            Credentials &amp; Foundations
          </h2>
        </div>
        <span className="font-code-md text-code-md text-on-surface-variant hidden md:inline-block">
          Verified from resume
        </span>
      </div>

      {/* Education & Core Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card">
          <span className="p-2.5 rounded bg-secondary/10 border border-secondary/20 text-secondary material-symbols-outlined inline-flex">
            school
          </span>
          <h3 className="text-headline-sm font-headline-sm text-on-surface">
            B.Tech — Computer Science
          </h3>
          <p className="text-body-sm font-body-sm text-on-surface-variant">
            S.C.R.I.E.T, CCS University
          </p>
          <div className="font-code-md text-label-sm text-secondary pt-1">
            2017 – 2021 · 7.2 CGPA
          </div>
        </div>

        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card">
          <span className="p-2.5 rounded bg-primary/10 border border-primary/20 text-primary material-symbols-outlined inline-flex">
            workspace_premium
          </span>
          <h3 className="text-headline-sm font-headline-sm text-on-surface">
            GATE 2022 Qualified
          </h3>
          <p className="text-body-sm font-body-sm text-on-surface-variant">
            Graduate Aptitude Test in Engineering — Computer Science &amp;
            Information Technology.
          </p>
          <div className="font-code-md text-label-sm text-primary pt-1">
            DSA · DBMS · CS Fundamentals
          </div>
        </div>

        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card">
          <span className="p-2.5 rounded bg-tertiary/10 border border-tertiary/20 text-tertiary material-symbols-outlined inline-flex">
            military_tech
          </span>
          <h3 className="text-headline-sm font-headline-sm text-on-surface">
            HackerRank Gold Badges
          </h3>
          <p className="text-body-sm font-body-sm text-on-surface-variant">
            Earned Gold Badges in both Java and Problem Solving (Algorithms).
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2 font-code-md text-label-sm pt-1">
            <span className="text-tertiary">Java · Problem Solving</span>
            <a
              className="text-primary hover:text-primary-fixed hover:underline transition-colors"
              href="https://www.hackerrank.com/profile/Sumit_Sirohi"
              rel="noopener noreferrer"
              target="_blank"
            >
              View Profile ↗
            </a>
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-lg bg-surface-container-low border border-outline-variant/30 flex items-start gap-4 interactive-card">
          <span className="p-2 rounded bg-primary/10 border border-primary/20 text-primary material-symbols-outlined shrink-0">
            verified
          </span>
          <div className="space-y-1">
            <h4 className="text-headline-sm font-headline-sm text-on-surface">
              Certified Core Java
            </h4>
            <p className="text-body-sm font-body-sm text-on-surface-variant">
              Internshala · 2021
            </p>
          </div>
        </div>

        <div className="p-5 rounded-lg bg-surface-container-low border border-outline-variant/30 flex items-start gap-4 interactive-card">
          <span className="p-2 rounded bg-secondary/10 border border-secondary/20 text-secondary material-symbols-outlined shrink-0">
            verified
          </span>
          <div className="space-y-1">
            <h4 className="text-headline-sm font-headline-sm text-on-surface">
              Certified in SQL
            </h4>
            <p className="text-body-sm font-body-sm text-on-surface-variant">
              University of Michigan · 2020
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
