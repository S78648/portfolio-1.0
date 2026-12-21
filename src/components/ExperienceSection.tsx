export function ExperienceSection() {
  return (
    <section className="space-y-8">
      <div className="border-b border-outline-variant/20 pb-4">
        <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
          {"// Industrial Deployments"}
        </span>
        <h2 className="text-headline-lg font-headline-lg text-on-surface">
          Production Experience &amp; Engineering Roles
        </h2>
      </div>
      <div className="space-y-6">
        {/* Experience Card 1: Stratisca */}
        <div className="p-6 md:p-8 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-6 interactive-card">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-outline-variant/20 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-headline-sm font-headline-sm text-on-surface">
                  Stratisca
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/30 text-label-sm font-label-sm">
                  CURRENT
                </span>
              </div>
              <div className="text-code-md font-code-md text-primary mt-1">
                Founding Technical Lead — Engineering &amp; AI Integration
              </div>
            </div>
            <div className="font-code-md text-code-md text-on-surface-variant flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">
                calendar_month
              </span>
              <span>Oct 2026 – Present · Full Time</span>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-body-md font-body-md text-on-surface-variant">
                Leading technical architecture and development of AI-powered
                business automation solutions, including an autonomous product
                catalogue for structured, intelligent product information
                processing.
              </p>
              <ul className="space-y-2 text-body-md font-body-md text-on-surface-variant list-disc pl-5">
                <li>
                  <strong className="text-on-surface">
                    Autonomous Catalogue Platform:
                  </strong>{" "}
                  Architecting and developing an autonomous catalogue platform
                  using Next.js, Prisma ORM, and PostgreSQL for structured
                  catalogue management.
                </li>
                <li>
                  <strong className="text-on-surface">
                    Data Architecture:
                  </strong>{" "}
                  Designing relational database schemas and data-access
                  workflows with Prisma to support intelligent product
                  information processing.
                </li>
                <li>
                  <strong className="text-on-surface">
                    AI-Driven Workflows:
                  </strong>{" "}
                  Building scalable application architecture that connects AI
                  capabilities with structured business data to automate
                  catalogue operations.
                </li>
                <li>
                  <strong className="text-on-surface">
                    Engineering Leadership:
                  </strong>{" "}
                  Leading engineering decisions, application architecture,
                  backend workflows, and API integration strategies for the
                  automation platform.
                </li>
                <li>
                  <strong className="text-on-surface">ERP Integration:</strong>{" "}
                  Exploring enterprise integration solutions that bridge legacy
                  ERP systems such as SAP and Tally with modern AI-driven
                  workflows for manufacturing and logistics businesses.
                </li>
              </ul>
            </div>
            <div className="lg:col-span-4 p-4 rounded bg-surface-container border border-outline-variant/20 space-y-3">
              <div className="text-label-sm font-label-sm text-on-surface-variant uppercase">
                Runtime Stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary font-code-md text-label-sm">
                  Next.js
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  Prisma ORM
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-secondary font-code-md text-label-sm">
                  PostgreSQL
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-tertiary font-code-md text-label-sm">
                  AI Orchestration
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  REST APIs
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  ERP Integration
                </span>
              </div>
              <div className="pt-3 border-t border-outline-variant/20 space-y-1.5">
                <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between">
                  <span>Domain</span>
                  <span className="text-primary font-semibold">
                    Autonomous Catalogues
                  </span>
                </div>
                <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between">
                  <span>Focus</span>
                  <span className="text-secondary font-semibold">
                    ERP Automation
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Experience Card 2: Sarvakamin */}
        <div className="p-6 md:p-8 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-6 interactive-card">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-outline-variant/20 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-headline-sm font-headline-sm text-on-surface">
                  Sarvakamin Consultancy Pvt. Ltd.
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant border border-outline-variant/30 text-label-sm font-label-sm">
                  COMPLETED
                </span>
              </div>
              <div className="text-code-md font-code-md text-primary mt-1">
                Backend Engineer — Spring Boot, Database &amp; System
                Architecture
              </div>
            </div>
            <div className="font-code-md text-code-md text-on-surface-variant flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">
                calendar_month
              </span>
              <span>Jan 2025 – Sept 2026 · On-Site/Hybrid</span>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-body-md font-body-md text-on-surface-variant">
                Architecting core enterprise REST APIs, database schemas, and
                micro-integrations for CRM, referral automation, and
                high-frequency business systems.
              </p>
              <ul className="space-y-2 text-body-md font-body-md text-on-surface-variant list-disc pl-5">
                <li>
                  <strong className="text-on-surface">
                    AWS S3 Infrastructure Migration:
                  </strong>{" "}
                  Re-architected legacy local disk uploads to secure AWS S3
                  pre-signed URLs with bucket lifecycle policies, decreasing
                  origin storage overhead by 65%.
                </li>
                <li>
                  <strong className="text-on-surface">
                    Batch Processing Pipeline:
                  </strong>{" "}
                  Designed an Excel bulk record processor leveraging Apache POI
                  and JDBC batch statements (
                  <code className="text-primary font-code-md">
                    rewriteBatchedStatements=true
                  </code>
                  ) executing 10,000+ validated rows in under 2.4s.
                </li>
                <li>
                  <strong className="text-on-surface">
                    JPA &amp; SQL Query Optimization:
                  </strong>{" "}
                  Identified and neutralized 14 critical N+1 query points using
                  named EntityGraphs, custom DTO projections, and composite
                  indexing, reducing average response latency by 80%.
                </li>
                <li>
                  <strong className="text-on-surface">
                    RBAC &amp; JWT Security:
                  </strong>{" "}
                  Deployed Spring Security 6 stateless authentication filters
                  with claim validation and role-based endpoint access control.
                </li>
              </ul>
            </div>
            {/* Tech Pills & Telemetry */}
            <div className="lg:col-span-4 p-4 rounded bg-surface-container border border-outline-variant/20 space-y-3">
              <div className="text-label-sm font-label-sm text-on-surface-variant uppercase">
                Runtime Stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary font-code-md text-label-sm">
                  Spring Boot 3
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  Java 17
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-secondary font-code-md text-label-sm">
                  PostgreSQL
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-tertiary font-code-md text-label-sm">
                  AWS S3
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  Docker
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  Apache POI
                </span>
              </div>
              <div className="pt-3 border-t border-outline-variant/20 space-y-1.5">
                <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between">
                  <span>Batch Ingestion</span>
                  <span className="text-primary font-semibold">
                    10k rows &lt; 2.4s
                  </span>
                </div>
                <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between">
                  <span>N+1 Reduction</span>
                  <span className="text-secondary font-semibold">
                    80% latency cut
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Experience Card 3: Saral ERP */}
        <div className="p-6 md:p-8 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-6 interactive-card">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-outline-variant/20 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-headline-sm font-headline-sm text-on-surface">
                  Saral ERP Solution Pvt. Ltd.
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant border border-outline-variant/30 text-label-sm font-label-sm">
                  COMPLETED
                </span>
              </div>
              <div className="text-code-md font-code-md text-secondary mt-1">
                Software Developer — Enterprise ERP &amp; Complex SQL
                Architecture
              </div>
            </div>
            <div className="font-code-md text-code-md text-on-surface-variant flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">
                calendar_month
              </span>
              <span>Jan 2024 – Dec 2024 · Full Time</span>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-body-md font-body-md text-on-surface-variant">
                Engineered mission-critical ERP backends spanning academic
                exams, inventory ledger tracking, and specialized enterprise
                matchmaking databases.
              </p>
              <ul className="space-y-2 text-body-md font-body-md text-on-surface-variant list-disc pl-5">
                <li>
                  <strong className="text-on-surface">
                    Transactional Stored Procedures:
                  </strong>{" "}
                  Authored and optimized over 30+ complex multi-table T-SQL
                  Stored Procedures and triggers maintaining ledger consistency
                  across concurrent write loads.
                </li>
                <li>
                  <strong className="text-on-surface">
                    Granular RBAC Security:
                  </strong>{" "}
                  Built hierarchical permission matrices mapping dozens of
                  institutional roles with dynamic row-level access filters.
                </li>
                <li>
                  <strong className="text-on-surface">
                    Legacy Database Optimization:
                  </strong>{" "}
                  Performed schema refactoring, re-indexing fragmented tables,
                  and eliminating cross-joins, transforming high-latency
                  multi-second reports into sub-300ms executions.
                </li>
              </ul>
            </div>
            <div className="lg:col-span-4 p-4 rounded bg-surface-container border border-outline-variant/20 space-y-3">
              <div className="text-label-sm font-label-sm text-on-surface-variant uppercase">
                Runtime Stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  Java Enterprise
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-secondary font-code-md text-label-sm">
                  MS SQL Server
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-tertiary font-code-md text-label-sm">
                  T-SQL Stored Procs
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  RBAC Systems
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary font-code-md text-label-sm">
                  Query Profiler
                </span>
              </div>
              <div className="pt-3 border-t border-outline-variant/20 space-y-1.5">
                <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between">
                  <span>Report Optimization</span>
                  <span className="text-secondary font-semibold">
                    &gt;70% speedup
                  </span>
                </div>
                <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between">
                  <span>Data Integrity</span>
                  <span className="text-primary font-semibold">
                    ACID Guaranteed
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
