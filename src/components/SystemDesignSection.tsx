export function SystemDesignSection() {
  return (
    <section className="space-y-8" id="system-design">
      <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
        <div>
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
            {"// High-Availability Blueprints"}
          </span>
          <h2 className="text-headline-lg font-headline-lg text-on-surface">
            System Design Visualizations
          </h2>
        </div>
        <span className="font-code-md text-code-md text-on-surface-variant hidden md:inline-block">
          Deterministic Architectural Patterns
        </span>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Architecture 1: Real-Time Chat System */}
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
          <div className="flex items-center justify-between border-b border-outline-variant/20 pb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-lg">
                chat
              </span>
              <h3 className="text-headline-sm font-headline-sm text-on-surface">
                Real-Time Chat System
              </h3>
            </div>
            <span className="font-code-md text-label-sm text-secondary">
              WebSocket + Redis Pub/Sub
            </span>
          </div>
          <p className="text-body-sm font-body-sm text-on-surface-variant">
            Horizontal scalability across multi-node Spring WebSocket clusters
            with state distributed over Redis Pub/Sub topics. Zero message loss
            ensured via write-behind persistent worker queues.
          </p>
          <div className="p-3.5 rounded bg-surface-container-lowest border border-outline-variant/20 font-code-md text-label-sm space-y-2 text-on-surface-variant">
            <div className="flex items-center justify-between text-on-surface">
              <span>[Client Nodes]</span> → <span>[NLB Layer]</span> →{" "}
              <span>[Spring WebSocket Pods (A, B, C)]</span>
            </div>
            <div className="p-2 rounded bg-surface-container border border-secondary/20 text-center text-secondary">
              ↑↓ Redis Channel: pub/sub fanout • Heartbeat 25s
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-primary">Cache: Redis (Sliding TTL)</span>
              <span className="text-tertiary">Fallback: PG Read Replica</span>
            </div>
          </div>
          <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between pt-1">
            <span>Concurrency: 50,000 active sockets</span>
            <span className="text-primary">P99 Fanout: &lt;15ms</span>
          </div>
        </div>

        {/* Architecture 2: Asynchronous Notification Engine */}
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
          <div className="flex items-center justify-between border-b border-outline-variant/20 pb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-lg">
                notifications_active
              </span>
              <h3 className="text-headline-sm font-headline-sm text-on-surface">
                Asynchronous Notification Engine
              </h3>
            </div>
            <span className="font-code-md text-label-sm text-primary">
              Idempotent Queue Worker
            </span>
          </div>
          <p className="text-body-sm font-body-sm text-on-surface-variant">
            Decoupled transactional event dispatch pipeline. Guaranteed
            at-least-once delivery with idempotency keys in Redis, exponential
            backoff retries, and dead-letter queues (DLQ).
          </p>
          <div className="p-3.5 rounded bg-surface-container-lowest border border-outline-variant/20 font-code-md text-label-sm space-y-2 text-on-surface-variant">
            <div className="flex items-center justify-between text-on-surface">
              <span>[Event Publisher]</span> →{" "}
              <span>[Message Queue / Event Bus]</span> →{" "}
              <span>[Worker Pods]</span>
            </div>
            <div className="p-2 rounded bg-surface-container border border-primary/20 text-center text-primary">
              Idempotency Verification (Redis SETNX key TTL 24h)
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-secondary">
                Dispatch: Email / SMS / WebPush
              </span>
              <span className="text-error">Retry Limit → DLQ Postgres</span>
            </div>
          </div>
          <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between pt-1">
            <span>Throughput: 1,200 events/sec</span>
            <span className="text-primary">Duplicate Rate: 0.00%</span>
          </div>
        </div>

        {/* Architecture 3: Food Delivery Backend Architecture */}
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
          <div className="flex items-center justify-between border-b border-outline-variant/20 pb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-tertiary text-lg">
                local_shipping
              </span>
              <h3 className="text-headline-sm font-headline-sm text-on-surface">
                Food Delivery Backend Architecture
              </h3>
            </div>
            <span className="font-code-md text-label-sm text-tertiary">
              Saga / Distributed Order Flow
            </span>
          </div>
          <p className="text-body-sm font-body-sm text-on-surface-variant">
            Microservice workflow handling orders, dynamic cart calculations,
            driver location polling, restaurant order acceptance, and webhook
            payment confirmations.
          </p>
          <div className="p-3.5 rounded bg-surface-container-lowest border border-outline-variant/20 font-code-md text-label-sm space-y-2 text-on-surface-variant">
            <div className="flex items-center justify-between text-on-surface">
              <span>[Client API]</span> → <span>[API Gateway]</span> →{" "}
              <span>[Order Service Orchestrator]</span>
            </div>
            <div className="p-2 rounded bg-surface-container border border-tertiary/20 text-center text-tertiary">
              Distributed Transaction: Payment • Inventory • Driver Geo-Query
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-primary">
                Geo: Redis GEOHASH driver pings
              </span>
              <span className="text-secondary">
                Payment: Webhook Reconciliation
              </span>
            </div>
          </div>
          <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between pt-1">
            <span>Saga Rollback: Automatic</span>
            <span className="text-primary">Isolation: Read-Committed</span>
          </div>
        </div>

        {/* Architecture 4: Food Ingredient Scanner & Rules Engine */}
        <div className="p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
          <div className="flex items-center justify-between border-b border-outline-variant/20 pb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-lg">
                document_scanner
              </span>
              <h3 className="text-headline-sm font-headline-sm text-on-surface">
                Food Ingredient Scanner Engine
              </h3>
            </div>
            <span className="font-code-md text-label-sm text-primary">
              OCR Pipeline &amp; Rules Engine
            </span>
          </div>
          <p className="text-body-sm font-body-sm text-on-surface-variant">
            Pipeline that ingests food label imagery, executes asynchronous OCR
            extraction, normalizes allergen strings, and queries user
            intolerance profiles against allergen knowledge graphs.
          </p>
          <div className="p-3.5 rounded bg-surface-container-lowest border border-outline-variant/20 font-code-md text-label-sm space-y-2 text-on-surface-variant">
            <div className="flex items-center justify-between text-on-surface">
              <span>[Label Upload]</span> → <span>[AWS S3 Bucket]</span> →{" "}
              <span>[Async OCR Worker]</span>
            </div>
            <div className="p-2 rounded bg-surface-container border border-primary/20 text-center text-primary">
              Text Tokenization &amp; Levenshtein Normalizer
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-secondary">Allergen Evaluation Matrix</span>
              <span className="text-on-surface">
                Response: Safety Flag &amp; Health Score
              </span>
            </div>
          </div>
          <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between pt-1">
            <span>Classification: Rule-Driven</span>
            <span className="text-primary">Worker Latency: &lt;450ms</span>
          </div>
        </div>
      </div>
    </section>
  );
}
