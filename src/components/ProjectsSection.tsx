"use client";

import { useState } from "react";
import { InspectionModal } from "@/components/InspectionModal";

type ProjectCategory = "all" | "backend" | "fullstack-erp";
type ActiveModal = "everise" | "chat" | null;

const BASE_TAB_CLASS =
  "px-3 py-1.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-all cursor-pointer";

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  const showBackend = filter === "all" || filter === "backend";
  const showFullStackErp = filter === "all" || filter === "fullstack-erp";

  return (
    <>
      <section className="space-y-8" id="projects">
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-outline-variant/20 pb-4 gap-4">
          <div>
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
              {"// Worked & Active Projects"}
            </span>
            <h2 className="text-headline-lg font-headline-lg text-on-surface">
              Projects &amp; Engineering Case Studies
            </h2>
          </div>
          {/* Interactive Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 font-label-sm text-label-sm">
            <button
              className={
                filter === "all"
                  ? "px-3 py-1.5 rounded bg-primary text-on-primary font-semibold transition-all cursor-pointer"
                  : BASE_TAB_CLASS
              }
              id="btn-filter-all"
              onClick={() => setFilter("all")}
              type="button"
            >
              All (6)
            </button>
            <button
              className={
                filter === "backend"
                  ? "px-3 py-1.5 rounded bg-secondary text-on-secondary font-semibold transition-all cursor-pointer"
                  : BASE_TAB_CLASS
              }
              id="btn-filter-backend"
              onClick={() => setFilter("backend")}
              type="button"
            >
              Java &amp; Backend (4)
            </button>
            <button
              className={
                filter === "fullstack-erp"
                  ? "px-3 py-1.5 rounded bg-tertiary text-on-tertiary font-semibold transition-all cursor-pointer"
                  : BASE_TAB_CLASS
              }
              id="btn-filter-enterprise"
              onClick={() => setFilter("fullstack-erp")}
              type="button"
            >
              Full-Stack AI &amp; ERP (2)
            </button>
          </div>
        </div>

        {/* Case Study 1: Everise Referral Portal */}
        {showBackend && (
          <div className="project-item p-6 md:p-8 rounded-lg bg-surface-container-low border border-primary/40 space-y-6 interactive-card relative">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/20 pb-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-2.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/30 font-label-sm text-label-sm font-semibold">
                  CLIENT / ORG PROJECT
                </span>
                <h3 className="text-headline-md font-headline-md text-on-surface">
                  Everise Referral Portal
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <button
                  className="text-label-sm font-label-sm text-primary border border-primary/30 px-2.5 py-1 rounded bg-primary/10 hover:bg-primary/20 transition-all flex items-center gap-1 cursor-pointer"
                  onClick={() => setActiveModal("everise")}
                  type="button"
                >
                  <span className="material-symbols-outlined text-xs">
                    zoom_in
                  </span>
                  View Pattern
                </button>
                <span className="text-code-md font-code-md text-on-surface-variant">
                  Private Repository
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                  Enterprise job referral backend supporting dynamic search,
                  filtering, sorting, and pagination across candidates,
                  employees, and referral offers with activity auditing.
                </p>
                <div className="space-y-3">
                  <div className="p-3.5 rounded bg-surface-container border border-outline-variant/20">
                    <div className="text-label-sm font-label-sm text-primary uppercase font-semibold">
                      Dynamic Querying &amp; Sorting
                    </div>
                    <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                      Built reusable JPA Specifications and Criteria API
                      subqueries for multi-criteria filtering across candidates,
                      employees, and referral offers, plus in-memory sorting for
                      derived DTO fields.
                    </p>
                  </div>
                  <div className="p-3.5 rounded bg-surface-container border border-outline-variant/20">
                    <div className="text-label-sm font-label-sm text-secondary uppercase font-semibold">
                      Auditing, Auth &amp; Tooling
                    </div>
                    <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                      Implemented Spring AOP-based user activity logging and
                      auditing alongside JWT authentication, Swagger/OpenAPI API
                      documentation, and Docker containerization.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-2 py-1 rounded bg-surface-container-high text-primary font-code-md text-label-sm">
                    Spring Boot
                  </span>
                  <span className="px-2 py-1 rounded bg-surface-container-high text-secondary font-code-md text-label-sm">
                    JPA Specifications
                  </span>
                  <span className="px-2 py-1 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                    Spring AOP
                  </span>
                  <span className="px-2 py-1 rounded bg-surface-container-high text-tertiary font-code-md text-label-sm">
                    PostgreSQL
                  </span>
                  <span className="px-2 py-1 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                    Swagger / OpenAPI
                  </span>
                  <span className="px-2 py-1 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                    Docker
                  </span>
                </div>
              </div>
              {/* Architecture Flow Diagram */}
              <div className="lg:col-span-6 p-4 rounded bg-surface-container-lowest border border-outline-variant/30 space-y-3 font-code-md text-code-md">
                <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between border-b border-outline-variant/20 pb-2">
                  <span>REQUEST &amp; QUERY FLOW</span>
                  <span className="text-primary flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-dot"></span>
                    REST / JSON
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="p-2.5 rounded bg-surface-container border border-outline-variant/20 flex items-center justify-between text-code-md hover:border-primary/40 transition-colors">
                    <span className="text-on-surface">
                      [Filter / Search / Pagination Request]
                    </span>
                    <span className="text-label-sm font-label-sm text-secondary">
                      OpenAPI Spec
                    </span>
                  </div>
                  <div className="text-center text-on-surface-variant text-xs flex justify-center items-center gap-1">
                    <span className="text-primary">↓</span> JWT Authentication
                  </div>
                  <div className="p-2.5 rounded bg-surface-container border border-outline-variant/20 flex items-center justify-between text-code-md hover:border-primary/40 transition-colors">
                    <span className="text-on-surface">
                      Security Filter + AOP Audit Logger
                    </span>
                    <span className="text-label-sm font-label-sm text-primary">
                      Activity Logged
                    </span>
                  </div>
                  <div className="text-center text-on-surface-variant text-xs flex justify-center items-center gap-1">
                    <span className="text-primary">↓</span> Dynamic Predicate
                    Builder
                  </div>
                  <div className="p-2.5 rounded bg-surface-container-high border border-primary/30 space-y-1">
                    <div className="text-primary font-semibold text-code-md">
                      JPA Specifications + Criteria API Subqueries
                    </div>
                    <div className="text-label-sm font-label-sm text-on-surface-variant">
                      Candidates · Employees · Referral Offers
                    </div>
                  </div>
                  <div className="text-center text-on-surface-variant text-xs flex justify-center items-center gap-1">
                    <span className="text-primary">↓</span> Indexed Projection
                    &amp; Derived Sort
                  </div>
                  <div className="p-2.5 rounded bg-surface-container border border-outline-variant/20 flex items-center justify-between text-code-md hover:border-primary/40 transition-colors">
                    <span className="text-tertiary">
                      PostgreSQL Relational Schema
                    </span>
                    <span className="text-label-sm font-label-sm text-primary">
                      DTO Response
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Case Study 2: Bling Inc. — Real-Time Chat Module */}
        {showBackend && (
          <div className="project-item p-6 md:p-8 rounded-lg bg-surface-container-low border border-secondary/40 space-y-6 interactive-card-cyan relative">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/20 pb-3">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-2.5 py-0.5 rounded bg-secondary/10 text-secondary border border-secondary/30 font-label-sm text-label-sm font-semibold">
                  CLIENT VIA SARVAKAMIN
                </span>
                <h3 className="text-headline-md font-headline-md text-on-surface">
                  Bling Inc. — Real-Time Chat Module
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <button
                  className="text-label-sm font-label-sm text-secondary border border-secondary/30 px-2.5 py-1 rounded bg-secondary/10 hover:bg-secondary/20 transition-all flex items-center gap-1 cursor-pointer"
                  onClick={() => setActiveModal("chat")}
                  type="button"
                >
                  <span className="material-symbols-outlined text-xs">
                    zoom_in
                  </span>
                  View Pattern
                </button>
                <span className="text-code-md font-code-md text-on-surface-variant">
                  Private Engagement
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                  Real-time messaging backend built for web and mobile clients
                  as a client engagement for Bling Inc. through Sarvakamin
                  Consultancy, using WebSocket, Socket.IO, and Redis Pub/Sub.
                </p>
                <div className="space-y-3">
                  <div className="p-3.5 rounded bg-surface-container border border-outline-variant/20">
                    <div className="text-label-sm font-label-sm text-secondary uppercase font-semibold">
                      Real-Time Event Distribution
                    </div>
                    <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                      Developed real-time messaging APIs using Java, Spring
                      Boot, WebSocket, and Socket.IO, paired with a Redis
                      Pub/Sub layer for chat event distribution and live message
                      delivery across clients.
                    </p>
                  </div>
                  <div className="p-3.5 rounded bg-surface-container border border-outline-variant/20">
                    <div className="text-label-sm font-label-sm text-primary uppercase font-semibold">
                      Caching &amp; Deployment
                    </div>
                    <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                      Integrated cached recent-message retrieval with database
                      fallback for reliable chat history reads, and configured
                      Docker-based application deployment.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-2 py-1 rounded bg-surface-container-high text-primary font-code-md text-label-sm">
                    Java &amp; Spring Boot
                  </span>
                  <span className="px-2 py-1 rounded bg-surface-container-high text-secondary font-code-md text-label-sm">
                    WebSocket
                  </span>
                  <span className="px-2 py-1 rounded bg-surface-container-high text-secondary font-code-md text-label-sm">
                    Socket.IO
                  </span>
                  <span className="px-2 py-1 rounded bg-surface-container-high text-primary font-code-md text-label-sm">
                    Redis Pub/Sub
                  </span>
                  <span className="px-2 py-1 rounded bg-surface-container-high text-tertiary font-code-md text-label-sm">
                    Docker
                  </span>
                </div>
              </div>
              {/* Architecture Flow */}
              <div className="lg:col-span-6 p-4 rounded bg-surface-container-lowest border border-outline-variant/30 space-y-3 font-code-md text-code-md">
                <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between border-b border-outline-variant/20 pb-2">
                  <span>MESSAGING FLOW</span>
                  <span className="text-secondary flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary pulse-dot"></span>
                    WebSocket / Socket.IO
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded bg-surface-container border border-secondary/30 text-center hover:border-secondary/60 transition-colors">
                      <div className="text-secondary font-semibold">
                        Web Client
                      </div>
                      <div className="text-on-surface-variant">
                        Live Socket Session
                      </div>
                    </div>
                    <div className="p-2 rounded bg-surface-container border border-secondary/30 text-center hover:border-secondary/60 transition-colors">
                      <div className="text-secondary font-semibold">
                        Mobile Client
                      </div>
                      <div className="text-on-surface-variant">
                        Live Socket Session
                      </div>
                    </div>
                  </div>
                  <div className="text-center text-on-surface-variant text-xs">
                    ↓ Publishes Chat Events ↓
                  </div>
                  <div className="p-3 rounded bg-surface-container-high border border-secondary/40 text-center hover:border-secondary transition-all">
                    <div className="text-secondary font-semibold text-code-md">
                      Redis Pub/Sub + Recent-Message Cache
                    </div>
                    <div className="text-label-sm font-label-sm text-on-surface-variant">
                      Event Distribution • Fast History Reads
                    </div>
                  </div>
                  <div className="text-center text-on-surface-variant text-xs">
                    ↓ Persistence &amp; Cache-Miss Fallback ↓
                  </div>
                  <div className="p-2.5 rounded bg-surface-container border border-outline-variant/20 flex items-center justify-between text-code-md">
                    <span className="text-tertiary">Primary Database</span>
                    <span className="text-label-sm font-label-sm text-primary">
                      Fallback Read Path
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Additional 4 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Project 3: Autonomous Catalogue (ACTIVE — Full-Stack AI) */}
          {showFullStackErp && (
            <div className="project-item p-6 rounded-lg bg-surface-container-low border border-primary/30 space-y-4 interactive-card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-headline-sm font-headline-sm text-on-surface">
                  Autonomous Catalogue
                </h4>
                <span className="text-label-sm font-label-sm text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/25 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-dot"></span>
                  ACTIVE · STRATISCA
                </span>
              </div>
              <p className="text-body-md font-body-md text-on-surface-variant">
                AI-powered product catalogue platform currently being built at
                Stratisca to organize, enrich, and automate structured product
                information management.
              </p>
              <div className="space-y-1.5 text-body-sm font-body-sm text-on-surface-variant">
                <div>
                  • <strong className="text-on-surface">Data Layer:</strong>{" "}
                  Full-stack Next.js architecture with Prisma ORM and PostgreSQL
                  for relational catalogue modeling and API integrations.
                </div>
                <div>
                  • <strong className="text-on-surface">AI Workflows:</strong>{" "}
                  Autonomous AI orchestration pipelines reducing manual
                  catalogue processing and enrichment work.
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary font-code-md text-label-sm">
                  Next.js
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-secondary font-code-md text-label-sm">
                  Prisma ORM
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-tertiary font-code-md text-label-sm">
                  PostgreSQL
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-secondary font-code-md text-label-sm">
                  AI Workflows
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  REST APIs
                </span>
              </div>
            </div>
          )}

          {/* Project 4: CalcFit Tracker (Personal Project — Java & Backend) */}
          {showBackend && (
            <div className="project-item p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-headline-sm font-headline-sm text-on-surface">
                  CalcFit Tracker
                </h4>
                <span className="text-label-sm font-label-sm text-secondary bg-secondary/10 px-2 py-0.5 rounded border border-secondary/20">
                  PERSONAL PROJECT
                </span>
              </div>
              <p className="text-body-md font-body-md text-on-surface-variant">
                Spring Boot REST API backend for user profiles and personalized
                nutrition-target calculations with normalized relational storage
                and automated test coverage.
              </p>
              <div className="space-y-1.5 text-body-sm font-body-sm text-on-surface-variant">
                <div>
                  • <strong className="text-on-surface">Security &amp; DB:</strong>{" "}
                  Spring Security with JWT access/refresh tokens, normalized
                  PostgreSQL schema with composite keys, and Flyway migrations.
                </div>
                <div>
                  • <strong className="text-on-surface">Quality &amp; Ops:</strong>{" "}
                  Docker Compose setup, Swagger/OpenAPI documentation, and
                  service tests using JUnit 5 and Mockito.
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary font-code-md text-label-sm">
                  Spring Boot
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  JWT Refresh Tokens
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-tertiary font-code-md text-label-sm">
                  PostgreSQL &amp; Flyway
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  JUnit 5 &amp; Mockito
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  Docker Compose
                </span>
              </div>
            </div>
          )}

          {/* Project 5: Saral ERP — Sycorian Matrimonial Management System */}
          {showFullStackErp && (
            <div className="project-item p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-headline-sm font-headline-sm text-on-surface">
                  Saral ERP — Sycorian Matrimonial System
                </h4>
                <span className="text-label-sm font-label-sm text-tertiary bg-tertiary/10 px-2 py-0.5 rounded border border-tertiary/20">
                  ENTERPRISE ERP
                </span>
              </div>
              <p className="text-body-md font-body-md text-on-surface-variant">
                Matrimonial management ERP module featuring preference-based
                matchmaking, exclusion of previously shortlisted profiles,
                role-based access control, and formatted PDF generation.
              </p>
              <div className="space-y-1.5 text-body-sm font-body-sm text-on-surface-variant">
                <div>
                  • <strong className="text-on-surface">Application:</strong>{" "}
                  CRUD workflows with search, sorting, pagination, RBAC, and PDF
                  export built on ASP.NET Web Forms and VB.NET.
                </div>
                <div>
                  • <strong className="text-on-surface">Database:</strong>{" "}
                  Created and modified Microsoft SQL Server stored procedures to
                  support matchmaking and operational workflows.
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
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
              </div>
            </div>
          )}

          {/* Project 6: SpringForge AI (PLANNED) */}
          {showBackend && (
            <div className="project-item p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 relative overflow-hidden interactive-card">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-headline-sm font-headline-sm text-on-surface">
                  SpringForge AI
                </h4>
                <span className="text-label-sm font-label-sm text-on-surface-variant bg-surface-container-high px-2 py-0.5 rounded border border-outline-variant/40">
                  PLANNED · CONCEPT
                </span>
              </div>
              <p className="text-body-md font-body-md text-on-surface-variant">
                Planned CLI and API developer tool to scaffold clean Spring Boot
                project structures — entities, DTOs, repositories, Flyway
                migrations, and Docker configs — from declarative domain
                schemas.
              </p>
              <div className="space-y-1.5 text-body-sm font-body-sm text-on-surface-variant">
                <div>
                  • <strong className="text-on-surface">Goal:</strong> Cut
                  repetitive boilerplate when starting Spring Boot services
                  while enforcing layered conventions.
                </div>
                <div>
                  • <strong className="text-on-surface">Status:</strong> On the
                  personal roadmap (not yet started or deployed).
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary font-code-md text-label-sm">
                  Spring Boot
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-secondary font-code-md text-label-sm">
                  Code Scaffolding
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  Flyway &amp; Docker
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Illustrative Pattern Modals */}
      <InspectionModal
        accent="primary"
        closeLabel="Close Pattern"
        icon="schema"
        id="modal-everise"
        isOpen={activeModal === "everise"}
        onClose={() => setActiveModal(null)}
        title="Illustrative Pattern — Dynamic JPA Filtering"
      >
        <div className="text-primary">
          {"// Representative Specification pattern (not production code)"}
        </div>
        <div>
          Specification&lt;Referral&gt; spec = Specification
        </div>
        <div className="pl-4">
          .where(hasStatus(filter.status()))
        </div>
        <div className="pl-4">
          .and(createdAfter(filter.fromDate()))
        </div>
        <div className="pl-4">
          .and(matchesCandidateQuery(filter.search()));
        </div>
        <div className="text-secondary pt-2">
          {"// Paired with Spring AOP @Around advice for audit logging"}
        </div>
        <div className="text-tertiary">
          Indexed joins + derived DTO sorting keep query logic composable.
        </div>
      </InspectionModal>

      <InspectionModal
        accent="secondary"
        closeLabel="Close Pattern"
        icon="hub"
        id="modal-chat"
        isOpen={activeModal === "chat"}
        onClose={() => setActiveModal(null)}
        title="Illustrative Pattern — Redis Pub/Sub Chat Flow"
      >
        <div className="text-secondary">
          {"// Representative cross-node fanout flow (not production code)"}
        </div>
        <div>1. Client sends message over WebSocket / Socket.IO</div>
        <div>2. Service persists message &amp; updates recent-message cache</div>
        <div>3. Service publishes event to Redis Pub/Sub room channel</div>
        <div>4. Subscribed server instances push update to active clients</div>
        <div>5. History reads hit Redis cache first, falling back to DB</div>
        <div className="text-primary pt-2">
          Decouples live delivery from a single application instance.
        </div>
      </InspectionModal>
    </>
  );
}
