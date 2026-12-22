export function TechStackSection() {
  return (
    <section className="space-y-8" id="tech-stack">
      <div className="border-b border-outline-variant/20 pb-4">
        <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
          {"// Technical Skills"}
        </span>
        <h2 className="text-headline-lg font-headline-lg text-on-surface">
          Technical Stack Matrix
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Category 1: Languages */}
        <div className="p-5 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card">
          <div className="flex items-center gap-2 text-primary font-code-md text-code-md border-b border-outline-variant/20 pb-2">
            <span className="material-symbols-outlined text-sm">code</span>
            <span>Programming Languages</span>
          </div>
          <ul className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
            <li className="flex items-center justify-between">
              <span className="text-on-surface">Java</span>
              <span className="font-code-md text-label-sm text-primary">
                Backend
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">SQL</span>
              <span className="font-code-md text-label-sm text-primary">
                PostgreSQL / T-SQL
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">TypeScript / JavaScript</span>
              <span className="font-code-md text-label-sm text-on-surface-variant">
                Full-Stack
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">VB.NET</span>
              <span className="font-code-md text-label-sm text-tertiary">
                Enterprise ERP
              </span>
            </li>
          </ul>
        </div>

        {/* Category 2: Backend & Full-Stack */}
        <div className="p-5 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card">
          <div className="flex items-center gap-2 text-primary font-code-md text-code-md border-b border-outline-variant/20 pb-2">
            <span className="material-symbols-outlined text-sm">token</span>
            <span>Backend &amp; Frameworks</span>
          </div>
          <ul className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
            <li className="flex items-center justify-between">
              <span className="text-on-surface">Spring Boot &amp; Spring MVC</span>
              <span className="font-code-md text-label-sm text-primary">
                REST APIs
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">Spring Security (JWT, RBAC)</span>
              <span className="font-code-md text-label-sm text-primary">
                Auth
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">Spring Data JPA &amp; Hibernate</span>
              <span className="font-code-md text-label-sm text-primary">
                ORM
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">Next.js &amp; Prisma ORM</span>
              <span className="font-code-md text-label-sm text-secondary">
                Full-Stack AI
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">ASP.NET Web Forms</span>
              <span className="font-code-md text-label-sm text-tertiary">
                ERP
              </span>
            </li>
          </ul>
        </div>

        {/* Category 3: Core Java & CS */}
        <div className="p-5 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card">
          <div className="flex items-center gap-2 text-secondary font-code-md text-code-md border-b border-outline-variant/20 pb-2">
            <span className="material-symbols-outlined text-sm">memory</span>
            <span>Core Java &amp; CS Fundamentals</span>
          </div>
          <ul className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
            <li className="flex items-center justify-between">
              <span className="text-on-surface">OOP &amp; SOLID Principles</span>
              <span className="font-code-md text-label-sm text-secondary">
                Design
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">IoC, DI &amp; Spring AOP</span>
              <span className="font-code-md text-label-sm text-secondary">
                Framework
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">
                Collections, Reflection &amp; Serialization
              </span>
              <span className="font-code-md text-label-sm text-secondary">
                Core Java
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">DSA &amp; DBMS</span>
              <span className="font-code-md text-label-sm text-primary">
                GATE Qualified
              </span>
            </li>
          </ul>
        </div>

        {/* Category 4: Databases & Messaging */}
        <div className="p-5 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card">
          <div className="flex items-center gap-2 text-tertiary font-code-md text-code-md border-b border-outline-variant/20 pb-2">
            <span className="material-symbols-outlined text-sm">database</span>
            <span>Databases &amp; Optimization</span>
          </div>
          <ul className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
            <li className="flex items-center justify-between">
              <span className="text-on-surface">PostgreSQL</span>
              <span className="font-code-md text-label-sm text-tertiary">
                Relational
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">Microsoft SQL Server</span>
              <span className="font-code-md text-label-sm text-tertiary">
                Stored Procs
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">
                Redis (Pub/Sub &amp; Caching)
              </span>
              <span className="font-code-md text-label-sm text-secondary">
                In-Memory
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">
                Indexing &amp; Query Optimization
              </span>
              <span className="font-code-md text-label-sm text-primary">
                Performance
              </span>
            </li>
          </ul>
        </div>

        {/* Category 5: Real-Time, Cloud & DevOps */}
        <div className="p-5 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card">
          <div className="flex items-center gap-2 text-secondary font-code-md text-code-md border-b border-outline-variant/20 pb-2">
            <span className="material-symbols-outlined text-sm">
              cloud_queue
            </span>
            <span>Real-Time, Cloud &amp; DevOps</span>
          </div>
          <ul className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
            <li className="flex items-center justify-between">
              <span className="text-on-surface">
                WebSocket &amp; Socket.IO
              </span>
              <span className="font-code-md text-label-sm text-secondary">
                Real-Time
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">AWS (S3) &amp; Azure</span>
              <span className="font-code-md text-label-sm text-tertiary">
                Cloud
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">
                Docker &amp; Docker Compose
              </span>
              <span className="font-code-md text-label-sm text-on-surface-variant">
                Containers
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">
                API Gateway &amp; CI/CD Concepts
              </span>
              <span className="font-code-md text-label-sm text-on-surface-variant">
                Delivery
              </span>
            </li>
          </ul>
        </div>

        {/* Category 6: Testing & Tooling */}
        <div className="p-5 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-3 interactive-card">
          <div className="flex items-center gap-2 text-primary font-code-md text-code-md border-b border-outline-variant/20 pb-2">
            <span className="material-symbols-outlined text-sm">build</span>
            <span>Testing &amp; Tooling</span>
          </div>
          <ul className="space-y-2 text-body-sm font-body-sm text-on-surface-variant">
            <li className="flex items-center justify-between">
              <span className="text-on-surface">JUnit 5 &amp; Mockito</span>
              <span className="font-code-md text-label-sm text-primary">
                Testing
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">Swagger / OpenAPI</span>
              <span className="font-code-md text-label-sm text-on-surface-variant">
                API Docs
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">Flyway Migrations</span>
              <span className="font-code-md text-label-sm text-primary">
                Schema
              </span>
            </li>
            <li className="flex items-center justify-between">
              <span className="text-on-surface">
                Git, Gradle, Code Reviews &amp; Agile
              </span>
              <span className="font-code-md text-label-sm text-on-surface-variant">
                Workflow
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
