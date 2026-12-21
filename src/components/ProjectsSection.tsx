"use client";

import { useState } from "react";
import { InspectionModal } from "@/components/InspectionModal";

type ProjectCategory = "all" | "distributed" | "enterprise";
type ActiveModal = "everise" | "chat" | null;

const BASE_TAB_CLASS =
  "px-3 py-1.5 rounded bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-all cursor-pointer";

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  const showEnterprise = filter === "all" || filter === "enterprise";
  const showDistributed = filter === "all" || filter === "distributed";

  return (
    <>
      <section className="space-y-8" id="projects">
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-outline-variant/20 pb-4 gap-4">
          <div>
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
              {"// Code Artifacts & Deep Dives"}
            </span>
            <h2 className="text-headline-lg font-headline-lg text-on-surface">
              Featured Technical Projects &amp; Case Studies
            </h2>
          </div>
          {/* Interactive Filter Tabs */}
          <div className="flex items-center gap-2 font-label-sm text-label-sm">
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
                filter === "distributed"
                  ? "px-3 py-1.5 rounded bg-secondary text-on-secondary font-semibold transition-all cursor-pointer"
                  : BASE_TAB_CLASS
              }
              id="btn-filter-distributed"
              onClick={() => setFilter("distributed")}
              type="button"
            >
              Distributed / Realtime
            </button>
            <button
              className={
                filter === "enterprise"
                  ? "px-3 py-1.5 rounded bg-tertiary text-on-tertiary font-semibold transition-all cursor-pointer"
                  : BASE_TAB_CLASS
              }
              id="btn-filter-enterprise"
              onClick={() => setFilter("enterprise")}
              type="button"
            >
              Enterprise &amp; SQL
            </button>
          </div>
        </div>

        {/* Case Study 1: Everise Referral Portal */}
        {showEnterprise && (
          <div className="project-item project-enterprise p-6 md:p-8 rounded-lg bg-surface-container-low border border-primary/40 space-y-6 interactive-card relative">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/20 pb-3">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/30 font-label-sm text-label-sm font-semibold">
                  FEATURED CASE STUDY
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
                  Inspect Spec
                </button>
                <span className="text-code-md font-code-md text-on-surface-variant">
                  repo/everise-referral-service
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Narrative & Problem/Solution */}
              <div className="lg:col-span-6 space-y-4">
                <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                  Enterprise employee referral network handling candidate
                  multi-stage tracking, audit trails, and automated status
                  transitions with fine-grained access control.
                </p>
                <div className="space-y-3">
                  <div className="p-3.5 rounded bg-surface-container border border-outline-variant/20">
                    <div className="text-label-sm font-label-sm text-primary uppercase font-semibold">
                      Engineering Challenge
                    </div>
                    <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                      Dynamic recruitment filters with 12+ combinations caused
                      massive nested queries and cartesian products.
                      Additionally, candidate status changes needed tamper-proof
                      audit trails.
                    </p>
                  </div>
                  <div className="p-3.5 rounded bg-surface-container border border-outline-variant/20">
                    <div className="text-label-sm font-label-sm text-secondary uppercase font-semibold">
                      Architecture Solution
                    </div>
                    <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                      Implemented dynamic JPA Specifications leveraging
                      CriteriaBuilder subqueries. Injected Spring AOP aspects
                      around repository mutations to automatically log user IDs,
                      IP signatures, and timestamp diffs.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-2 py-1 rounded bg-surface-container-high text-primary font-code-md text-label-sm">
                    Spring Boot 3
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
                    Docker
                  </span>
                </div>
              </div>
              {/* Right: Architecture Flow Diagram & DTO Flow */}
              <div className="lg:col-span-6 p-4 rounded bg-surface-container-lowest border border-outline-variant/30 space-y-3 font-code-md text-code-md">
                <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between border-b border-outline-variant/20 pb-2">
                  <span>DTO INVOCATION FLOW</span>
                  <span className="text-primary flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-dot"></span>
                    HTTP/2 TLS
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="p-2.5 rounded bg-surface-container border border-outline-variant/20 flex items-center justify-between text-code-md hover:border-primary/40 transition-colors">
                    <span className="text-on-surface">
                      [POST /api/v1/referrals/search]
                    </span>
                    <span className="text-label-sm font-label-sm text-secondary">
                      JSON Payload
                    </span>
                  </div>
                  <div className="text-center text-on-surface-variant text-xs flex justify-center items-center gap-1">
                    <span className="text-primary">↓</span> Passed to
                    Authorization Chain
                  </div>
                  <div className="p-2.5 rounded bg-surface-container border border-outline-variant/20 flex items-center justify-between text-code-md hover:border-primary/40 transition-colors">
                    <span className="text-on-surface">
                      JwtAuthFilter → SecurityContextHolder
                    </span>
                    <span className="text-label-sm font-label-sm text-primary">
                      Claims: Verified
                    </span>
                  </div>
                  <div className="text-center text-on-surface-variant text-xs flex justify-center items-center gap-1">
                    <span className="text-primary">↓</span> Injected into
                    Service
                  </div>
                  <div className="p-2.5 rounded bg-surface-container-high border border-primary/30 space-y-1">
                    <div className="text-primary font-semibold text-code-md">
                      ReferralSpecification.buildQuery(filterDto)
                    </div>
                    <div className="text-label-sm font-label-sm text-on-surface-variant">
                      CriteriaBuilder.and(cb.equal(root.get(&quot;stage&quot;),
                      stage), ...)
                    </div>
                  </div>
                  <div className="text-center text-on-surface-variant text-xs flex justify-center items-center gap-1">
                    <span className="text-primary">↓</span> Execution &amp;
                    Interception
                  </div>
                  <div className="p-2.5 rounded bg-surface-container border border-outline-variant/20 flex items-center justify-between text-code-md hover:border-primary/40 transition-colors">
                    <span className="text-tertiary">
                      PostgreSQL + Flyway Schema V3.2
                    </span>
                    <span className="text-label-sm font-label-sm text-primary">
                      Query Plan: Indexed Scan
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Case Study 2: Real-Time Chat Enhancer */}
        {showDistributed && (
          <div className="project-item project-distributed p-6 md:p-8 rounded-lg bg-surface-container-low border border-secondary/40 space-y-6 interactive-card-cyan relative">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/20 pb-3">
              <div className="flex items-center gap-3">
                <span className="px-2.5 py-0.5 rounded bg-secondary/10 text-secondary border border-secondary/30 font-label-sm text-label-sm font-semibold">
                  DISTRIBUTED REAL-TIME
                </span>
                <h3 className="text-headline-md font-headline-md text-on-surface">
                  Real-Time Chat Enhancer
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
                  Inspect Topology
                </button>
                <span className="text-code-md font-code-md text-on-surface-variant">
                  repo/distributed-chat-runtime
                </span>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Narrative */}
              <div className="lg:col-span-6 space-y-4">
                <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed">
                  Multi-instance bidirectional chat backend designed to scale
                  horizontally across multiple application pods using WebSocket
                  STOMP and Redis Pub/Sub channels.
                </p>
                <div className="space-y-3">
                  <div className="p-3.5 rounded bg-surface-container border border-outline-variant/20">
                    <div className="text-label-sm font-label-sm text-secondary uppercase font-semibold">
                      Horizontal Fanout Isolation
                    </div>
                    <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                      When User A on Pod 1 messages User B connected to Pod 2,
                      standard memory WebSockets fail. Built a Redis Pub/Sub
                      channel listener that relays frames across cluster nodes
                      without sticky session dependencies.
                    </p>
                  </div>
                  <div className="p-3.5 rounded bg-surface-container border border-outline-variant/20">
                    <div className="text-label-sm font-label-sm text-primary uppercase font-semibold">
                      Durability &amp; Delivery Guarantee
                    </div>
                    <p className="text-body-sm font-body-sm text-on-surface-variant mt-1">
                      Recent conversation history caches in Redis with
                      sliding-window TTLs, with asynchronous worker writes to
                      PostgreSQL ensuring Zero message drops during high volume
                      burst traffic.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-2 py-1 rounded bg-surface-container-high text-secondary font-code-md text-label-sm">
                    WebSocket (STOMP)
                  </span>
                  <span className="px-2 py-1 rounded bg-surface-container-high text-primary font-code-md text-label-sm">
                    Redis Pub/Sub
                  </span>
                  <span className="px-2 py-1 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                    Spring Boot 3
                  </span>
                  <span className="px-2 py-1 rounded bg-surface-container-high text-tertiary font-code-md text-label-sm">
                    Async Persistence
                  </span>
                </div>
              </div>
              {/* Right: Architecture Flow */}
              <div className="lg:col-span-6 p-4 rounded bg-surface-container-lowest border border-outline-variant/30 space-y-3 font-code-md text-code-md">
                <div className="text-label-sm font-label-sm text-on-surface-variant flex justify-between border-b border-outline-variant/20 pb-2">
                  <span>SOCKET DISPATCH TOPOLOGY</span>
                  <span className="text-secondary flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary pulse-dot"></span>
                    WSS Handshake
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2 rounded bg-surface-container border border-secondary/30 text-center hover:border-secondary/60 transition-colors">
                      <div className="text-secondary font-semibold">
                        Client 1 (Pod A)
                      </div>
                      <div className="text-on-surface-variant">
                        Active WebSocket
                      </div>
                    </div>
                    <div className="p-2 rounded bg-surface-container border border-secondary/30 text-center hover:border-secondary/60 transition-colors">
                      <div className="text-secondary font-semibold">
                        Client 2 (Pod B)
                      </div>
                      <div className="text-on-surface-variant">
                        Active WebSocket
                      </div>
                    </div>
                  </div>
                  <div className="text-center text-on-surface-variant text-xs">
                    ↓ Publishes to Cluster Broker ↓
                  </div>
                  <div className="p-3 rounded bg-surface-container-high border border-secondary/40 text-center hover:border-secondary transition-all">
                    <div className="text-secondary font-semibold text-code-md">
                      Redis Channel: chat:room:{"{id}"}
                    </div>
                    <div className="text-label-sm font-label-sm text-on-surface-variant">
                      Pub/Sub Message Relay • Zero State on Edge Nodes
                    </div>
                  </div>
                  <div className="text-center text-on-surface-variant text-xs">
                    ↓ Asynchronous Write Worker ↓
                  </div>
                  <div className="p-2.5 rounded bg-surface-container border border-outline-variant/20 flex items-center justify-between text-code-md">
                    <span className="text-tertiary">
                      PostgreSQL Message Store
                    </span>
                    <span className="text-label-sm font-label-sm text-primary">
                      Batch JDBC Flush
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Additional 4 Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Project 3: CalcFit Tracker */}
          {showDistributed && (
            <div className="project-item project-distributed p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
              <div className="flex items-center justify-between">
                <h4 className="text-headline-sm font-headline-sm text-on-surface">
                  CalcFit Tracker
                </h4>
              </div>
              <p className="text-body-md font-body-md text-on-surface-variant">
                Full-featured personal nutrition, caloric metrics, and fitness
                monitoring engine with automated daily macro aggregation and
                user analytics endpoints.
              </p>
              <div className="space-y-1.5 text-body-sm font-body-sm text-on-surface-variant">
                <div>
                  • <strong className="text-on-surface">Security:</strong>{" "}
                  Stateless JWT authentication with refresh token rotation and
                  revocation blacklists.
                </div>
                <div>
                  • <strong className="text-on-surface">Persistence:</strong>{" "}
                  Automated PostgreSQL Flyway migrations running in Docker
                  Compose environments.
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary font-code-md text-label-sm">
                  Spring Boot 3
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  JWT Rotation
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-tertiary font-code-md text-label-sm">
                  PostgreSQL
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  Docker
                </span>
              </div>
            </div>
          )}

          {/* Project 4: Autonomous Catalogue */}
          {showEnterprise && (
            <div className="project-item project-enterprise p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
              <div className="flex items-center justify-between">
                <h4 className="text-headline-sm font-headline-sm text-on-surface">
                  Autonomous Catalogue
                </h4>
                <span className="text-label-sm font-label-sm text-secondary bg-secondary/10 px-2 py-0.5 rounded border border-secondary/20">
                  AI-Powered System
                </span>
              </div>
              <p className="text-body-md font-body-md text-on-surface-variant">
                Autonomous product catalogue that organizes, manages, and
                intelligently processes structured product information for
                business automation workflows.
              </p>
              <div className="space-y-1.5 text-body-sm font-body-sm text-on-surface-variant">
                <div>
                  •{" "}
                  <strong className="text-on-surface">
                    Application &amp; Data Layer:
                  </strong>{" "}
                  Next.js full-stack architecture with Prisma ORM over
                  PostgreSQL for relational catalogue schemas and data-access
                  workflows.
                </div>
                <div>
                  •{" "}
                  <strong className="text-on-surface">
                    Intelligent Automation:
                  </strong>{" "}
                  AI-powered rule engines and REST APIs automate catalogue
                  operations and connect structured business data to ERP
                  integration flows.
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
                  AI Rule Engine
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  REST APIs
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  ERP Integration
                </span>
              </div>
            </div>
          )}

          {/* Project 5: Saral ERP — Sycorian Matrimonial System */}
          {showEnterprise && (
            <div className="project-item project-enterprise p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 interactive-card">
              <div className="flex items-center justify-between">
                <h4 className="text-headline-sm font-headline-sm text-on-surface">
                  Saral ERP — Sycorian Matrimonial System
                </h4>
                <span className="text-label-sm font-label-sm text-tertiary bg-tertiary/10 px-2 py-0.5 rounded border border-tertiary/20">
                  Enterprise SQL
                </span>
              </div>
              <p className="text-body-md font-body-md text-on-surface-variant">
                Enterprise matrimonial database management engine supporting
                complex multi-attribute matchmaking filters, exclusion criteria,
                and membership privileges.
              </p>
              <div className="space-y-1.5 text-body-sm font-body-sm text-on-surface-variant">
                <div>
                  •{" "}
                  <strong className="text-on-surface">Database Layer:</strong>{" "}
                  Heavily indexed T-SQL stored procedures processing
                  multi-parameter search algorithms across 100k+ member
                  profiles.
                </div>
                <div>
                  • <strong className="text-on-surface">Optimization:</strong>{" "}
                  Re-structured queries to eliminate table locks during peak
                  hours.
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-tertiary font-code-md text-label-sm">
                  MS SQL Server
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  Stored Procedures
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary font-code-md text-label-sm">
                  Java Enterprise
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  Indexing
                </span>
              </div>
            </div>
          )}

          {/* Project 6: SpringForge AI */}
          {showDistributed && (
            <div className="project-item project-distributed p-6 rounded-lg bg-surface-container-low border border-outline-variant/30 space-y-4 relative overflow-hidden interactive-card">
              <div className="flex items-center justify-between">
                <h4 className="text-headline-sm font-headline-sm text-on-surface">
                  SpringForge AI
                </h4>
                <span className="text-label-sm font-label-sm text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-dot"></span>
                  CURRENTLY BUILDING / EXPERIMENTAL
                </span>
              </div>
              <p className="text-body-md font-body-md text-on-surface-variant">
                Intelligent CLI &amp; API utility generating
                enterprise-compliant Spring Boot codebases with pre-wired JPA
                EntityGraphs, DTO mappers, Flyway scripts, and standard Docker
                configs based on YAML domain schemas.
              </p>
              <div className="space-y-1.5 text-body-sm font-body-sm text-on-surface-variant">
                <div>
                  •{" "}
                  <strong className="text-on-surface">
                    Deterministic AST:
                  </strong>{" "}
                  Generates clean, idiomatic Java 17 bytecode stubs instead of
                  generic hallucinated code snippets.
                </div>
                <div>
                  • <strong className="text-on-surface">Ecosystem:</strong>{" "}
                  Built specifically to accelerate clean backend scaffolding
                  without tech debt.
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2">
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-primary font-code-md text-label-sm">
                  Spring Boot 3
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-secondary font-code-md text-label-sm">
                  Code Synthesis
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface font-code-md text-label-sm">
                  CLI Daemon
                </span>
                <span className="px-2 py-0.5 rounded bg-surface-container-high text-tertiary font-code-md text-label-sm">
                  Template Engine
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Architectural Inspection Modals */}
      <InspectionModal
        accent="primary"
        icon="schema"
        id="modal-everise"
        isOpen={activeModal === "everise"}
        onClose={() => setActiveModal(null)}
        title="Everise Referral Query Execution Plan"
      >
        <div className="text-primary">
          {"// JPA Specification Predicate Tree"}
        </div>
        <div>SELECT r.* FROM referral_entity r</div>
        <div>JOIN candidate_profile c ON r.candidate_id = c.id</div>
        <div>WHERE r.status = &apos;REVIEWING&apos;</div>
        <div>AND r.created_at &gt;= &apos;2025-01-01&apos;</div>
        <div className="text-secondary">
          {"/* Plan: Index Scan using idx_referral_status_created on referral_entity */"}
        </div>
        <div className="text-tertiary">
          Execution Time: 1.48 ms | Cost: 4.12
        </div>
      </InspectionModal>

      <InspectionModal
        accent="secondary"
        icon="hub"
        id="modal-chat"
        isOpen={activeModal === "chat"}
        onClose={() => setActiveModal(null)}
        title="Redis Cluster STOMP Topology Trace"
      >
        <div className="text-secondary">
          {"// STOMP Broker Channel Configuration"}
        </div>
        <div>
          @Override public void configureMessageBroker(MessageBrokerRegistry
          registry) {"{"}
        </div>
        <div className="pl-4">
          registry.enableStompBrokerRelay(&quot;/topic&quot;,
          &quot;/queue&quot;)
        </div>
        <div className="pl-8">
          .setRelayHost(&quot;cluster-redis.internal&quot;)
        </div>
        <div className="pl-8">.setRelayPort(6379)</div>
        <div className="pl-8">.setClientLogin(&quot;worker-node-1&quot;);</div>
        <div>{"}"}</div>
        <div className="text-primary">
          Status: 3 Broker Relays Connected | 0 Buffer Overflows
        </div>
      </InspectionModal>
    </>
  );
}
