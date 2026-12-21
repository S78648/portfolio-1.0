export function PhilosophySection() {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
        <div>
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
            {"// Core Doctrine"}
          </span>
          <h2 className="text-headline-lg font-headline-lg text-on-surface">
            Deterministic Systems Over Decorative Code
          </h2>
        </div>
        <span className="hidden md:inline-block font-code-md text-code-md text-on-surface-variant">
          pkg/philosophy/architecture_rules.java
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Philosophy Card 1 */}
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded bg-primary/10 border border-primary/20 text-primary material-symbols-outlined">
              layers
            </span>
            <h3 className="text-headline-sm font-headline-sm text-on-surface">
              Strict Layered Boundary Isolation
            </h3>
          </div>
          <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
            Data access leakages degrade enterprise applications over time.
            Enforcing absolute decoupling across the Controller, Service, and
            Repository boundaries ensures domain entities never expose
            underlying tables or trigger uncontrolled lazy loading outside
            transactional contexts.
          </p>
          <div className="font-code-md text-code-md text-on-surface-variant p-3 rounded bg-surface-container-lowest border border-outline-variant/20">
            <span className="text-primary">HTTP Request</span> →{" "}
            <span className="text-secondary">DTO Validation</span> →{" "}
            <span className="text-on-surface">Transactional Service</span> →{" "}
            <span className="text-tertiary">Projection Repository</span>
          </div>
        </div>
        {/* Philosophy Card 2 */}
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded bg-secondary/10 border border-secondary/20 text-secondary material-symbols-outlined">
              query_stats
            </span>
            <h3 className="text-headline-sm font-headline-sm text-on-surface">
              Eradicating N+1 &amp; Locking Contention
            </h3>
          </div>
          <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
            Optimizing database latency starts at compile time. By applying JPA
            EntityGraphs, Criteria subqueries, and explicit SQL projections
            rather than blindly invoking ORM relationships, queries execute
            deterministically with predictable execution plans.
          </p>
          <div className="font-code-md text-code-md text-on-surface-variant p-3 rounded bg-surface-container-lowest border border-outline-variant/20">
            <span className="text-primary">@EntityGraph</span>(attributePaths ={" "}
            {"{"}&quot;user&quot;, &quot;audits&quot;{"}"}) ·{" "}
            <span className="text-secondary">HikariCP</span> pool tuning
          </div>
        </div>
      </div>
    </section>
  );
}
