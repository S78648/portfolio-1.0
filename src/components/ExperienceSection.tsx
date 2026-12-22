export function ExperienceSection() {
  return (
    <section className="space-y-8" id="experience">
      <div className="border-b border-outline-variant/20 pb-4">
        <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
          {"// Professional Experience"}
        </span>
        <h2 className="text-headline-lg font-headline-lg text-on-surface">
          Work History &amp; Engineering Roles
        </h2>
      </div>
      <div className="space-y-6">
        {/* Experience 1: Stratisca */}
        <div className="p-6 md:p-8 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-6 interactive-card">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-outline-variant/20 pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-headline-sm font-headline-sm text-on-surface">
                  Stratisca
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/30 text-label-sm font-label-sm">
                  CURRENT
                </span>
              </div>
              <div className="text-code-md font-code-md text-primary mt-1">
                Founding Technical Lead — AI &amp; Full-Stack Engineering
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
                Leading technical architecture and end-to-end development of an
                AI-powered Autonomous Catalogue platform for structured product
                data management.
              </p>
              <ul className="space-y-2 text-body-md font-body-md text-on-surface-variant list-disc pl-5">
                <li>
                  <strong className="text-on-surface">
                    Full-Stack Platform:
                  </strong>{" "}
                  Building the Autonomous Catalogue application using Next.js,
                  Prisma ORM, and PostgreSQL.
                </li>
                <li>
                  <strong className="text-on-surface">
                    AI-Driven Workflows:
                  </strong>{" "}
                  Designing autonomous AI workflows for catalogue data
                  processing, organization, enrichment, and orchestration to
                  reduce manual operational effort.
                </li>
                <li>
                  <strong className="text-on-surface">
                    Data Modeling &amp; APIs:
                  </strong>{" "}
                  Developing backend data models, relational database schemas,
                  and API integrations using Prisma and PostgreSQL.
                </li>
                <li>
                  <strong className="text-on-surface">
                    Technical Ownership:
                  </strong>{" "}
                  Contributing to product architecture, technical decisions, and
                  end-to-end feature delivery.
                </li>
              </ul>
            </div>
            <div className="lg:col-span-4 p-4 rounded bg-surface-container border border-outline-variant/20 space-y-3">
              <div className="text-label-sm font-label-sm text-on-surface-variant uppercase">
                Stack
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
                  AI Workflows
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  REST APIs
                </span>
              </div>
              <div className="pt-3 border-t border-outline-variant/20 space-y-1.5">
                <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between gap-2">
                  <span>Product</span>
                  <span className="text-primary font-semibold text-right">
                    Autonomous Catalogue
                  </span>
                </div>
                <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between gap-2">
                  <span>Focus</span>
                  <span className="text-secondary font-semibold text-right">
                    AI &amp; Full-Stack
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Experience 2: Sarvakamin Consultancy */}
        <div className="p-6 md:p-8 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-6 interactive-card">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-outline-variant/20 pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-headline-sm font-headline-sm text-on-surface">
                  Sarvakamin Consultancy Pvt. Ltd.
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant border border-outline-variant/30 text-label-sm font-label-sm">
                  CONSULTANCY
                </span>
              </div>
              <div className="text-code-md font-code-md text-primary mt-1">
                Backend Engineer — Java, Spring Boot &amp; PostgreSQL
              </div>
            </div>
            <div className="font-code-md text-code-md text-on-surface-variant flex items-center gap-1.5">
              <span className="material-symbols-outlined text-sm">
                calendar_month
              </span>
              <span>Jan 2025 – Sept 2026</span>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-3">
              <p className="text-body-md font-body-md text-on-surface-variant">
                Built backend APIs, data pipelines, and real-time modules across
                internal workflow systems and client engagements (including{" "}
                <strong className="text-on-surface">Bling Inc.</strong>) on
                behalf of the consultancy.
              </p>
              <ul className="space-y-2 text-body-md font-body-md text-on-surface-variant list-disc pl-5">
                <li>
                  <strong className="text-on-surface">
                    REST API Development:
                  </strong>{" "}
                  Designed and developed REST APIs using Spring Boot and
                  PostgreSQL for CRM and workflow systems.
                </li>
                <li>
                  <strong className="text-on-surface">
                    AWS S3 Storage Migration:
                  </strong>{" "}
                  Migrated file storage to AWS S3 to reduce application-server
                  storage dependency and improve scalability.
                </li>
                <li>
                  <strong className="text-on-surface">
                    Excel Import Pipeline:
                  </strong>{" "}
                  Developed an Excel import pipeline with data validation,
                  transformation, and bulk database persistence.
                </li>
                <li>
                  <strong className="text-on-surface">
                    Schema Design &amp; Query Tuning:
                  </strong>{" "}
                  Designed relational schemas for job referral workflows,
                  optimized data access with database indexing and JPA
                  projections, and refactored inefficient Hibernate queries to
                  resolve N+1 query issues.
                </li>
              </ul>
            </div>
            <div className="lg:col-span-4 p-4 rounded bg-surface-container border border-outline-variant/20 space-y-3">
              <div className="text-label-sm font-label-sm text-on-surface-variant uppercase">
                Stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary font-code-md text-label-sm">
                  Spring Boot
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  Java
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-secondary font-code-md text-label-sm">
                  PostgreSQL
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-tertiary font-code-md text-label-sm">
                  AWS S3
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  JPA / Hibernate
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  Docker
                </span>
              </div>
              <div className="pt-3 border-t border-outline-variant/20 space-y-1.5">
                <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between gap-2">
                  <span>Engagement</span>
                  <span className="text-primary font-semibold text-right">
                    Client &amp; CRM Systems
                  </span>
                </div>
                <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between gap-2">
                  <span>Key Focus</span>
                  <span className="text-secondary font-semibold text-right">
                    APIs &amp; N+1 Fixes
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Experience 3: Saral ERP */}
        <div className="p-6 md:p-8 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-6 interactive-card">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-outline-variant/20 pb-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-headline-sm font-headline-sm text-on-surface">
                  Saral ERP Solution Pvt. Ltd.
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant border border-outline-variant/30 text-label-sm font-label-sm">
                  COMPLETED
                </span>
              </div>
              <div className="text-code-md font-code-md text-secondary mt-1">
                Software Developer — ASP.NET Web Forms, VB.NET &amp; SQL Server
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
                Developed and maintained enterprise ERP modules covering
                Inventory Management, Examination Management, and Matrimonial
                Management.
              </p>
              <ul className="space-y-2 text-body-md font-body-md text-on-surface-variant list-disc pl-5">
                <li>
                  <strong className="text-on-surface">
                    Enterprise ERP Modules:
                  </strong>{" "}
                  Built and maintained workflows across Inventory, Examination,
                  and Matrimonial Management using ASP.NET Web Forms, VB.NET,
                  and SQL Server.
                </li>
                <li>
                  <strong className="text-on-surface">
                    SQL Queries &amp; Stored Procedures:
                  </strong>{" "}
                  Implemented and enhanced business workflows, database
                  operations, and data retrieval logic using SQL queries and
                  stored procedures.
                </li>
                <li>
                  <strong className="text-on-surface">
                    Core Application Features:
                  </strong>{" "}
                  Implemented CRUD operations, search, filtering, sorting,
                  pagination, role-based access control, and formatted PDF
                  generation across relevant modules.
                </li>
              </ul>
            </div>
            <div className="lg:col-span-4 p-4 rounded bg-surface-container border border-outline-variant/20 space-y-3">
              <div className="text-label-sm font-label-sm text-on-surface-variant uppercase">
                Stack
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-secondary font-code-md text-label-sm">
                  ASP.NET Web Forms
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  VB.NET
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-tertiary font-code-md text-label-sm">
                  MS SQL Server
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  Stored Procedures
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary font-code-md text-label-sm">
                  RBAC &amp; PDF Gen
                </span>
              </div>
              <div className="pt-3 border-t border-outline-variant/20 space-y-1.5">
                <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between gap-2">
                  <span>Modules</span>
                  <span className="text-secondary font-semibold text-right">
                    Inventory · Exam · ERP
                  </span>
                </div>
                <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between gap-2">
                  <span>Database</span>
                  <span className="text-primary font-semibold text-right">
                    SQL Server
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
