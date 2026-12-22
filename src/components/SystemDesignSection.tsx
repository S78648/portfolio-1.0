export function SystemDesignSection() {
  return (
    <section className="space-y-8" id="system-design">
      <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
        <div>
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
            {"// Reference Architecture Blueprints"}
          </span>
          <h2 className="text-headline-lg font-headline-lg text-on-surface">
            System Design Patterns
          </h2>
        </div>
        <span className="font-code-md text-code-md text-on-surface-variant hidden md:inline-block">
          Conceptual blueprints (non-benchmark)
        </span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pattern 1: Real-Time Chat */}
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
          <div className="flex items-center justify-between border-b border-outline-variant/20 pb-3 gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-lg">
                chat
              </span>
              <h3 className="text-headline-sm font-headline-sm text-on-surface">
                Real-Time Chat Fanout
              </h3>
            </div>
            <span className="font-code-md text-label-sm text-secondary">
              WebSocket + Redis Pub/Sub
            </span>
          </div>
          <p className="text-body-sm font-body-sm text-on-surface-variant">
            Scaling WebSocket/Socket.IO messaging across multiple backend
            instances by publishing chat events through Redis Pub/Sub and
            serving recent history from cache with database fallback.
          </p>
          <div className="p-3.5 rounded bg-surface-container-lowest border border-outline-variant/20 font-code-md text-label-sm space-y-2 text-on-surface-variant">
            <div className="flex flex-wrap items-center justify-between gap-1 text-on-surface">
              <span>[Clients]</span> → <span>[Load Balancer]</span> →{" "}
              <span>[App Instances]</span>
            </div>
            <div className="p-2 rounded bg-surface-container border border-secondary/20 text-center text-secondary">
              ↑↓ Redis Pub/Sub Channel · Recent-Message Cache
            </div>
            <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
              <span className="text-primary">Read Path: Cache-First</span>
              <span className="text-tertiary">Fallback: SQL Database</span>
            </div>
          </div>
          <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between pt-1">
            <span>Pattern: Pub/Sub Fanout</span>
            <span className="text-primary">Stateless Edge Nodes</span>
          </div>
        </div>

        {/* Pattern 2: Autonomous AI Catalogue Pipeline */}
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
          <div className="flex items-center justify-between border-b border-outline-variant/20 pb-3 gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-lg">
                auto_awesome
              </span>
              <h3 className="text-headline-sm font-headline-sm text-on-surface">
                AI Catalogue Processing Flow
              </h3>
            </div>
            <span className="font-code-md text-label-sm text-primary">
              Next.js + Prisma + AI
            </span>
          </div>
          <p className="text-body-sm font-body-sm text-on-surface-variant">
            Reference workflow for ingesting unstructured product inputs,
            running AI-assisted extraction and enrichment steps, validating
            structured records, and persisting them to PostgreSQL.
          </p>
          <div className="p-3.5 rounded bg-surface-container-lowest border border-outline-variant/20 font-code-md text-label-sm space-y-2 text-on-surface-variant">
            <div className="flex flex-wrap items-center justify-between gap-1 text-on-surface">
              <span>[Raw Product Data]</span> →{" "}
              <span>[AI Orchestration]</span> →{" "}
              <span>[Schema Validation]</span>
            </div>
            <div className="p-2 rounded bg-surface-container border border-primary/20 text-center text-primary">
              Normalization · Enrichment · Human-Review Queue
            </div>
            <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
              <span className="text-secondary">ORM: Prisma Type-Safe Layer</span>
              <span className="text-tertiary">Store: PostgreSQL</span>
            </div>
          </div>
          <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between pt-1">
            <span>Pattern: Orchestrated Workflow</span>
            <span className="text-primary">Structured Output</span>
          </div>
        </div>

        {/* Pattern 3: Bulk Import & Object Storage */}
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
          <div className="flex items-center justify-between border-b border-outline-variant/20 pb-3 gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary text-lg">
                upload_file
              </span>
              <h3 className="text-headline-sm font-headline-sm text-on-surface">
                Bulk Excel Import &amp; S3 Storage
              </h3>
            </div>
            <span className="font-code-md text-label-sm text-tertiary">
              Validation &amp; Persistence
            </span>
          </div>
          <p className="text-body-sm font-body-sm text-on-surface-variant">
            Decoupling file storage from application servers using AWS S3,
            coupled with staged parsing, row-level validation, data
            transformation, and bulk database persistence.
          </p>
          <div className="p-3.5 rounded bg-surface-container-lowest border border-outline-variant/20 font-code-md text-label-sm space-y-2 text-on-surface-variant">
            <div className="flex flex-wrap items-center justify-between gap-1 text-on-surface">
              <span>[Upload]</span> → <span>[AWS S3]</span> →{" "}
              <span>[Parse &amp; Validate]</span>
            </div>
            <div className="p-2 rounded bg-surface-container border border-tertiary/20 text-center text-tertiary">
              Transform Records · Flag Invalid Rows · Batch Persist
            </div>
            <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
              <span className="text-primary">Storage: Stateless App Server</span>
              <span className="text-secondary">Target: PostgreSQL</span>
            </div>
          </div>
          <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between pt-1">
            <span>Pattern: ETL Pipeline</span>
            <span className="text-primary">Row-Level Validation</span>
          </div>
        </div>

        {/* Pattern 4: Secure Stateless REST API */}
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
          <div className="flex items-center justify-between border-b border-outline-variant/20 pb-3 gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-lg">
                verified_user
              </span>
              <h3 className="text-headline-sm font-headline-sm text-on-surface">
                Stateless Auth &amp; Audit Pipeline
              </h3>
            </div>
            <span className="font-code-md text-label-sm text-primary">
              Spring Security + AOP
            </span>
          </div>
          <p className="text-body-sm font-body-sm text-on-surface-variant">
            Combining JWT access and refresh token authentication with
            role-based access control, cross-cutting AOP audit logging, and
            versioned Flyway database migrations.
          </p>
          <div className="p-3.5 rounded bg-surface-container-lowest border border-outline-variant/20 font-code-md text-label-sm space-y-2 text-on-surface-variant">
            <div className="flex flex-wrap items-center justify-between gap-1 text-on-surface">
              <span>[Client]</span> → <span>[JWT Filter]</span> →{" "}
              <span>[RBAC + AOP]</span>
            </div>
            <div className="p-2 rounded bg-surface-container border border-primary/20 text-center text-primary">
              Access / Refresh Token Check · Activity Logging
            </div>
            <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
              <span className="text-secondary">Docs: Swagger / OpenAPI</span>
              <span className="text-tertiary">Migrations: Flyway</span>
            </div>
          </div>
          <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between pt-1">
            <span>Pattern: Defense in Depth</span>
            <span className="text-primary">Role-Based Access</span>
          </div>
        </div>
      </div>
    </section>
  );
}
