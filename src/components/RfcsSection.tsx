export function RfcsSection() {
  return (
    <section className="space-y-8">
      <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
        <div>
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
            {"// Technical RFCs & Deep Research"}
          </span>
          <h2 className="text-headline-lg font-headline-lg text-on-surface">
            Engineering RFCs &amp; Architectural Notes
          </h2>
        </div>
        <span className="font-code-md text-code-md text-on-surface-variant hidden md:inline-block">
          Deterministic Technical Writing
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* RFC 1 */}
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card group cursor-pointer">
          <div className="flex items-center justify-between">
            <span className="font-code-md text-label-sm text-primary">
              RFC-001 • PERFORMANCE
            </span>
            <span className="text-label-sm font-label-sm text-on-surface-variant">
              4 min read
            </span>
          </div>
          <h3 className="text-headline-sm font-headline-sm text-on-surface group-hover:text-primary transition-colors">
            Solving Hibernate N+1 Queries with EntityGraphs
          </h3>
          <p className="text-body-sm font-body-sm text-on-surface-variant leading-relaxed">
            Why traditional{" "}
            <code className="text-primary font-code-md">FetchType.EAGER</code>{" "}
            causes silent cartesian query spikes, and how named EntityGraphs
            dynamically alter the SQL fetch tree per endpoint execution without
            entity pollution.
          </p>
          <div className="text-code-md text-primary flex items-center gap-1 font-semibold pt-1 group-hover:translate-x-1 transition-transform">
            <span>Read Architecture Memo</span> →
          </div>
        </div>

        {/* RFC 2 */}
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card-cyan group cursor-pointer">
          <div className="flex items-center justify-between">
            <span className="font-code-md text-label-sm text-secondary">
              RFC-002 • DATA ACCESS
            </span>
            <span className="text-label-sm font-label-sm text-on-surface-variant">
              6 min read
            </span>
          </div>
          <h3 className="text-headline-sm font-headline-sm text-on-surface group-hover:text-secondary transition-colors">
            JPA Specifications for Dynamic Multi-Filter APIs
          </h3>
          <p className="text-body-sm font-body-sm text-on-surface-variant leading-relaxed">
            A deep breakdown of composing composable, type-safe SQL predicates
            with JPA Criteria API to replace brittle query parameter branching
            with reusable Specification predicates.
          </p>
          <div className="text-code-md text-secondary flex items-center gap-1 font-semibold pt-1 group-hover:translate-x-1 transition-transform">
            <span>Read Architecture Memo</span> →
          </div>
        </div>

        {/* RFC 3 */}
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card group cursor-pointer">
          <div className="flex items-center justify-between">
            <span className="font-code-md text-label-sm text-tertiary">
              RFC-003 • DISTRIBUTED SYSTEMS
            </span>
            <span className="text-label-sm font-label-sm text-on-surface-variant">
              5 min read
            </span>
          </div>
          <h3 className="text-headline-sm font-headline-sm text-on-surface group-hover:text-tertiary transition-colors">
            Redis Pub/Sub vs Message Queues: Choosing the Right Primitive
          </h3>
          <p className="text-body-sm font-body-sm text-on-surface-variant leading-relaxed">
            Contrasting at-most-once transient delivery in Redis Pub/Sub against
            durable Kafka/RabbitMQ consumer groups for real-time web tier push
            architectures.
          </p>
          <div className="text-code-md text-tertiary flex items-center gap-1 font-semibold pt-1 group-hover:translate-x-1 transition-transform">
            <span>Read Architecture Memo</span> →
          </div>
        </div>

        {/* RFC 4 */}
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card group cursor-pointer">
          <div className="flex items-center justify-between">
            <span className="font-code-md text-label-sm text-primary">
              RFC-004 • RUNTIME INTERNALS
            </span>
            <span className="text-label-sm font-label-sm text-on-surface-variant">
              7 min read
            </span>
          </div>
          <h3 className="text-headline-sm font-headline-sm text-on-surface group-hover:text-primary transition-colors">
            Understanding HashMap &amp; hashCode Collision Internals
          </h3>
          <p className="text-body-sm font-body-sm text-on-surface-variant leading-relaxed">
            Deconstructing Java 8+ HashMap node treeification: bucket
            linked-list transition to Red-Black Trees when collision thresholds
            hit 8 elements, and its performance implications under heavy load.
          </p>
          <div className="text-code-md text-primary flex items-center gap-1 font-semibold pt-1 group-hover:translate-x-1 transition-transform">
            <span>Read Architecture Memo</span> →
          </div>
        </div>
      </div>
    </section>
  );
}
