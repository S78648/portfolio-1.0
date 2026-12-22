export function PhilosophySection() {
  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
        <div>
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
            {"// Engineering Approach"}
          </span>
          <h2 className="text-headline-lg font-headline-lg text-on-surface">
            Clean Architecture, Predictable Data Access
          </h2>
        </div>
        <span className="hidden md:inline-block font-code-md text-code-md text-on-surface-variant">
          How I build backend &amp; full-stack systems
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded bg-primary/10 border border-primary/20 text-primary material-symbols-outlined">
              layers
            </span>
            <h3 className="text-headline-sm font-headline-sm text-on-surface">
              Layered Design &amp; Clear Boundaries
            </h3>
          </div>
          <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
            Separating controllers, services, DTOs, and persistence layers keeps
            APIs maintainable as business rules grow. It also makes validation,
            auditing, and unit testing with JUnit and Mockito straightforward.
          </p>
          <div className="font-code-md text-code-md text-on-surface-variant p-3 rounded bg-surface-container-lowest border border-outline-variant/20">
            <span className="text-primary">API Layer</span> →{" "}
            <span className="text-secondary">Auth &amp; Validation</span> →{" "}
            <span className="text-on-surface">Service Logic</span> →{" "}
            <span className="text-tertiary">Repository / Schema</span>
          </div>
        </div>
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded bg-secondary/10 border border-secondary/20 text-secondary material-symbols-outlined">
              query_stats
            </span>
            <h3 className="text-headline-sm font-headline-sm text-on-surface">
              Query Efficiency &amp; Practical Caching
            </h3>
          </div>
          <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
            Most backend slowdowns come from avoidable database work. I focus on
            normalized relational schemas, proper indexing, JPA projections,
            fixing Hibernate N+1 issues, stored procedures, and targeted Redis
            caching with database fallbacks.
          </p>
          <div className="font-code-md text-code-md text-on-surface-variant p-3 rounded bg-surface-container-lowest border border-outline-variant/20">
            <span className="text-primary">Indexed SQL</span> ·{" "}
            <span className="text-secondary">JPA Projections</span> ·{" "}
            <span className="text-tertiary">Redis Fallback</span>
          </div>
        </div>
      </div>
    </section>
  );
}
