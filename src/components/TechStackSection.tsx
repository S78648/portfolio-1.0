export function TechStackSection() {
  return (
    <section className="space-y-8" id="tech-stack">
      <div className="border-b border-outline-variant/20 pb-4">
        <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
          {"// Ecosystem & Tooling"}
        </span>
        <h2 className="text-headline-lg font-headline-lg text-on-surface">
          Technical Stack Matrix
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Category 1 */}
        <div className="p-5 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card">
          <div className="flex items-center gap-2 text-primary font-code-md text-code-md border-b border-outline-variant/20 pb-2">
            <span className="material-symbols-outlined text-sm">code</span>
            <span>Languages &amp; Runtimes</span>
          </div>
          <ul className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
            <li className="flex items-center justify-between">
              <span className="text-on-surface">Java (17 LTS, 11)</span>
              <span className="font-code-md text-label-sm text-primary">
                Primary
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">SQL (PostgreSQL, T-SQL)</span>
              <span className="font-code-md text-label-sm text-primary">
                Advanced
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">TypeScript / JavaScript</span>
              <span className="font-code-md text-label-sm text-on-surface-variant">
                Applied
              </span>
            </li>
          </ul>
        </div>

        {/* Category 2 */}
        <div className="p-5 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card">
          <div className="flex items-center gap-2 text-primary font-code-md text-code-md border-b border-outline-variant/20 pb-2">
            <span className="material-symbols-outlined text-sm">token</span>
            <span>Backend &amp; Frameworks</span>
          </div>
          <ul className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
            <li className="flex items-center justify-between">
              <span className="text-on-surface">Spring Boot 3.x</span>
              <span className="font-code-md text-label-sm text-primary">
                Expert
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">
                Spring Security 6 (JWT, RBAC)
              </span>
              <span className="font-code-md text-label-sm text-primary">
                Advanced
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">
                Spring Data JPA &amp; Hibernate
              </span>
              <span className="font-code-md text-label-sm text-primary">
                Advanced
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">REST API Architecture</span>
              <span className="font-code-md text-label-sm text-primary">
                Advanced
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">Next.js (Full-Stack React)</span>
              <span className="font-code-md text-label-sm text-primary">
                Applied
              </span>
            </li>
          </ul>
        </div>

        {/* Category 3 */}
        <div className="p-5 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card">
          <div className="flex items-center gap-2 text-secondary font-code-md text-code-md border-b border-outline-variant/20 pb-2">
            <span className="material-symbols-outlined text-sm">memory</span>
            <span>Core Java &amp; Engineering</span>
          </div>
          <ul className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
            <li className="flex items-center justify-between">
              <span className="text-on-surface">OOP &amp; SOLID Principles</span>
              <span className="font-code-md text-label-sm text-secondary">
                Strict
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">IoC, DI &amp; Spring AOP</span>
              <span className="font-code-md text-label-sm text-secondary">
                Core
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">
                Collections &amp; Multithreading
              </span>
              <span className="font-code-md text-label-sm text-secondary">
                Core
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">Reflection &amp; Generics</span>
              <span className="font-code-md text-label-sm text-secondary">
                Core
              </span>
            </li>
          </ul>
        </div>

        {/* Category 4 */}
        <div className="p-5 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card">
          <div className="flex items-center gap-2 text-tertiary font-code-md text-code-md border-b border-outline-variant/20 pb-2">
            <span className="material-symbols-outlined text-sm">database</span>
            <span>Databases &amp; Caching</span>
          </div>
          <ul className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
            <li className="flex items-center justify-between">
              <span className="text-on-surface">PostgreSQL</span>
              <span className="font-code-md text-label-sm text-tertiary">
                Primary
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">MS SQL Server</span>
              <span className="font-code-md text-label-sm text-tertiary">
                Enterprise
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">
                Redis (Cache, Pub/Sub, TTL)
              </span>
              <span className="font-code-md text-label-sm text-secondary">
                Advanced
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">HikariCP Pool Optimization</span>
              <span className="font-code-md text-label-sm text-tertiary">
                Tuned
              </span>
            </li>
          </ul>
        </div>

        {/* Category 5 */}
        <div className="p-5 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card">
          <div className="flex items-center gap-2 text-secondary font-code-md text-code-md border-b border-outline-variant/20 pb-2">
            <span className="material-symbols-outlined text-sm">
              cloud_queue
            </span>
            <span>Real-Time &amp; Cloud</span>
          </div>
          <ul className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
            <li className="flex items-center justify-between">
              <span className="text-on-surface">
                WebSockets (STOMP Protocol)
              </span>
              <span className="font-code-md text-label-sm text-secondary">
                Real-Time
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">AWS S3 (Pre-Signed URLs)</span>
              <span className="font-code-md text-label-sm text-tertiary">
                Cloud
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">Docker &amp; Docker Compose</span>
              <span className="font-code-md text-label-sm text-on-surface-variant">
                Containers
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">Flyway Schema Migrations</span>
              <span className="font-code-md text-label-sm text-primary">
                Deterministic
              </span>
            </li>
          </ul>
        </div>

        {/* Category 6 */}
        <div className="p-5 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card">
          <div className="flex items-center gap-2 text-primary font-code-md text-code-md border-b border-outline-variant/20 pb-2">
            <span className="material-symbols-outlined text-sm">build</span>
            <span>Testing &amp; Developer Tooling</span>
          </div>
          <ul className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
            <li className="flex items-center justify-between">
              <span className="text-on-surface">JUnit 5 &amp; Mockito</span>
              <span className="font-code-md text-label-sm text-primary">
                Automated
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">Swagger / OpenAPI 3.0</span>
              <span className="font-code-md text-label-sm text-on-surface-variant">
                Documented
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">Git, Gradle, Maven</span>
              <span className="font-code-md text-label-sm text-on-surface-variant">
                Build
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">
                Linux CLI &amp; Bash Scripts
              </span>
              <span className="font-code-md text-label-sm text-on-surface-variant">
                Unix
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
