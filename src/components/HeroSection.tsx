"use client";

import { CounterMetric } from "@/components/CounterMetric";
import { usePortfolio } from "@/components/PortfolioContext";

export function HeroSection() {
  const { copyToClipboard, telemetry } = usePortfolio();

  return (
    <section
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      id="hero"
    >
      {/* Left Column: Bio & Core Pitch */}
      <div className="lg:col-span-7 space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/25 relative overflow-hidden">
            <span className="relative flex h-2 w-2">
              <span className="ping-slow absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="font-label-sm text-label-sm text-primary tracking-wider">
              SYSTEM STATUS: PRODUCTION READY
            </span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary/10 border border-secondary/25">
            <span className="material-symbols-outlined text-secondary text-xs">
              verified
            </span>
            <span className="font-label-sm text-label-sm text-secondary">
              GATE 2022 Qualified (CS/IT)
            </span>
          </div>
        </div>
        <h1 className="text-headline-xl font-headline-xl text-on-surface tracking-tight">
          Backend Engineer Building{" "}
          <span className="text-primary hover:text-primary-fixed transition-colors">
            Scalable APIs
          </span>
          , Real-Time Systems, and Enterprise Applications
        </h1>
        <p className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
          Java Backend Engineer with ~3 years of enterprise experience
          specializing in Spring Boot, REST APIs, SQL optimization, real-time
          communication, authentication, database design, and scalable backend
          architecture.
        </p>

        {/* Tech Pills Stack */}
        <div className="flex flex-wrap gap-2 pt-1">
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-on-surface font-code-md text-code-md flex items-center gap-1.5 hover:border-primary/40 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Java 17
          </span>
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-on-surface font-code-md text-code-md flex items-center gap-1.5 hover:border-primary/40 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Spring
            Boot 3.x
          </span>
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-on-surface font-code-md text-code-md hover:border-primary/40 transition-colors">
            Spring Security
          </span>
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-on-surface font-code-md text-code-md hover:border-primary/40 transition-colors">
            PostgreSQL
          </span>
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-secondary font-code-md text-code-md hover:border-secondary/40 transition-colors">
            Redis
          </span>
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-secondary font-code-md text-code-md hover:border-secondary/40 transition-colors">
            WebSocket
          </span>
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-on-surface font-code-md text-code-md hover:border-primary/40 transition-colors">
            Docker
          </span>
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-tertiary font-code-md text-code-md hover:border-tertiary/40 transition-colors">
            AWS S3
          </span>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-4 pt-3">
          <a
            className="px-5 py-2.5 rounded bg-primary text-on-primary font-body-md font-semibold hover:bg-primary-fixed-dim transition-all flex items-center gap-2 hover:shadow-[0_0_20px_rgba(78,222,163,0.3)] active:scale-95"
            href="#projects"
          >
            <span>Explore Architecture &amp; Projects</span>
            <span className="material-symbols-outlined text-sm">
              arrow_forward
            </span>
          </a>
          <div className="flex items-center gap-1">
            <a
              className="px-4 py-2.5 rounded bg-surface-container-high hover:bg-surface-container-highest border border-outline-variant/40 text-on-surface font-code-md text-code-md transition-all flex items-center gap-2 active:scale-95"
              href="mailto:sirohisumit4@gmail.com"
            >
              <span className="material-symbols-outlined text-sm text-primary">
                terminal
              </span>
              <span>sirohisumit4@gmail.com</span>
            </a>
            <button
              aria-label="Copy Email"
              className="p-2.5 rounded bg-surface-container-high hover:bg-surface-container-highest hover:text-primary border border-outline-variant/40 text-on-surface-variant transition-colors cursor-pointer active:scale-90"
              onClick={() =>
                copyToClipboard(
                  "sirohisumit4@gmail.com",
                  "Email copied to clipboard!"
                )
              }
              title="Copy Email"
              type="button"
            >
              <span className="material-symbols-outlined text-sm">
                content_copy
              </span>
            </button>
          </div>
        </div>

        {/* Quick Verified Telemetry Grid with Counter Animation */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-outline-variant/20">
          <div className="p-3 rounded bg-surface-container-lowest border border-outline-variant/20 interactive-card">
            <div className="text-label-sm font-label-sm text-on-surface-variant">
              TENURE
            </div>
            <CounterMetric
              className="text-headline-sm font-headline-sm text-on-surface mt-0.5"
              suffix="+ Yrs"
              value={2.5}
            />
            <div className="text-label-sm font-label-sm text-primary">
              Enterprise Exp
            </div>
          </div>
          <div className="p-3 rounded bg-surface-container-lowest border border-outline-variant/20 interactive-card">
            <div className="text-label-sm font-label-sm text-on-surface-variant">
              OPTIMIZATION
            </div>
            <CounterMetric
              className="text-headline-sm font-headline-sm text-primary mt-0.5"
              prefix="-"
              suffix="%"
              value={80}
            />
            <div className="text-label-sm font-label-sm text-on-surface-variant">
              N+1 Latency Cut
            </div>
          </div>
          <div className="p-3 rounded bg-surface-container-lowest border border-outline-variant/20 interactive-card">
            <div className="text-label-sm font-label-sm text-on-surface-variant">
              CONCURRENCY
            </div>
            <div className="text-headline-sm font-headline-sm text-secondary mt-0.5">
              0 Lock
            </div>
            <div className="text-label-sm font-label-sm text-on-surface-variant">
              Contention Faults
            </div>
          </div>
          <div className="p-3 rounded bg-surface-container-lowest border border-outline-variant/20 interactive-card">
            <div className="text-label-sm font-label-sm text-on-surface-variant">
              LOCUS
            </div>
            <div className="text-headline-sm font-headline-sm text-on-surface mt-0.5">
              India
            </div>
            <div className="text-label-sm font-label-sm text-tertiary">
              UTC +05:30 (IST)
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Interactive Live Architecture Diagram Card with Animated Traffic */}
      <div className="lg:col-span-5">
        <div className="rounded-lg bg-surface-container-low border border-outline-variant/40 p-5 shadow-2xl relative overflow-hidden backdrop-blur-md scanline-overlay">
          {/* Terminal Header */}
          <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-error/70"></span>
              <span className="w-3 h-3 rounded-full bg-tertiary/70"></span>
              <span className="w-3 h-3 rounded-full bg-primary/70"></span>
              <span className="font-code-md text-code-md text-on-surface-variant ml-2">
                mesh-topology-inspector.v3
              </span>
            </div>
            <span className="font-label-sm text-label-sm text-primary flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="ping-slow absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              STREAM ACTIVE
            </span>
          </div>

          {/* Topology Diagram Canvas */}
          <div className="space-y-4 font-code-md text-code-md relative">
            {/* Node 1: Ingress */}
            <div className="p-3 rounded bg-surface-container border border-outline-variant/30 flex items-center justify-between transition-all hover:border-secondary/50">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary text-base">
                  devices
                </span>
                <div>
                  <div className="text-on-surface font-semibold text-code-md">
                    Client Layer (Web / Mobile Apps)
                  </div>
                  <div className="text-on-surface-variant text-label-sm">
                    HTTPS / WSS / gRPC Payloads
                  </div>
                </div>
              </div>
              <span className="text-label-sm font-label-sm text-secondary bg-secondary/10 px-2 py-0.5 rounded border border-secondary/20">
                Edge CDN
              </span>
            </div>

            {/* Connection 1 with Live Pulsing Packet */}
            <div className="relative flex justify-center items-center py-0.5 -my-2">
              <div className="w-0.5 h-6 bg-gradient-to-b from-secondary/40 to-primary/40 relative flex justify-center">
                <div className="absolute w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_#4edea3] packet-down-fast"></div>
              </div>
              <span className="text-primary text-[11px] ml-4 font-mono bg-surface-container-low px-1.5 py-0.2 rounded border border-primary/20">
                ▼ [JWT Bearer + TLS 1.3 Termination]
              </span>
            </div>

            {/* Node 2: Gateway & Security */}
            <div className="p-3 rounded bg-surface-container-high border border-primary/30 flex items-center justify-between relative transition-all hover:border-primary/60">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-primary text-base">
                  security
                </span>
                <div>
                  <div className="text-on-surface font-semibold text-code-md">
                    Spring Cloud Gateway + Spring Security
                  </div>
                  <div className="text-on-surface-variant text-label-sm">
                    OncePerRequestFilter · Token Validation
                  </div>
                </div>
              </div>
              <span className="text-label-sm font-label-sm text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
                Filter Chain
              </span>
            </div>

            {/* Connection 2 with Live Pulsing Packet */}
            <div className="relative flex justify-center items-center py-0.5 -my-2">
              <div className="w-0.5 h-6 bg-gradient-to-b from-primary/50 to-primary/30 relative flex justify-center">
                <div className="absolute w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_#4cd7f6] packet-down-delayed"></div>
              </div>
              <span className="text-primary text-[11px] ml-4 font-mono bg-surface-container-low px-1.5 py-0.2 rounded border border-primary/20">
                ▼ [AOP Auditing &amp; DTO Mapping]
              </span>
            </div>

            {/* Node 3: Core Service Layer */}
            <div className="p-3 rounded bg-surface-container border border-outline-variant/40 space-y-2 transition-all hover:border-primary/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-base">
                    memory
                  </span>
                  <span className="text-on-surface font-semibold text-code-md">
                    Spring Boot 3.x Service Layer
                  </span>
                </div>
                <span className="text-label-sm font-label-sm text-on-surface-variant">
                  JDK 17 LTS
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-label-sm font-label-sm">
                <div className="p-1.5 rounded bg-surface-container-lowest border border-outline-variant/20 text-on-surface-variant hover:text-on-surface transition-colors">
                  • Criteria API / Spec Builder
                </div>
                <div className="p-1.5 rounded bg-surface-container-lowest border border-outline-variant/20 text-on-surface-variant hover:text-on-surface transition-colors">
                  • Transactional Isolation (READ_COMMITTED)
                </div>
              </div>
            </div>

            {/* Connector Split */}
            <div className="flex justify-around -my-1 text-xs">
              <span className="text-secondary flex items-center gap-1 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary pulse-dot"></span>
                ↙ Pub/Sub / Cache
              </span>
              <span className="text-tertiary flex items-center gap-1 font-mono">
                Persistent Storage ↘
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary pulse-dot"></span>
              </span>
            </div>

            {/* Dual Backend Nodes: Redis and Postgres */}
            <div className="grid grid-cols-2 gap-3">
              {/* Redis */}
              <div className="p-3 rounded bg-surface-container border border-secondary/30 transition-all hover:border-secondary hover:shadow-[0_0_12px_rgba(76,215,246,0.15)]">
                <div className="flex items-center gap-1.5 text-secondary font-semibold text-code-md mb-1">
                  <span className="material-symbols-outlined text-sm">
                    cached
                  </span>
                  <span>Redis Cluster</span>
                </div>
                <p className="text-label-sm font-label-sm text-on-surface-variant">
                  Pub/Sub Fanout · 15m TTL Session State
                </p>
                <div
                  className="mt-2 text-label-sm font-label-sm text-secondary bg-secondary/10 px-1.5 py-0.5 rounded inline-block"
                  id="mesh-redis-latency"
                >
                  {telemetry.redisLatency}
                </div>
              </div>
              {/* PostgreSQL */}
              <div className="p-3 rounded bg-surface-container border border-tertiary/30 transition-all hover:border-tertiary hover:shadow-[0_0_12px_rgba(255,185,95,0.15)]">
                <div className="flex items-center gap-1.5 text-tertiary font-semibold text-code-md mb-1">
                  <span className="material-symbols-outlined text-sm">
                    database
                  </span>
                  <span>PostgreSQL Primary</span>
                </div>
                <p className="text-label-sm font-label-sm text-on-surface-variant">
                  HikariCP Pool · Flyway Migrations
                </p>
                <div
                  className="mt-2 text-label-sm font-label-sm text-tertiary bg-tertiary/10 px-1.5 py-0.5 rounded inline-block"
                  id="mesh-hikari-pool"
                >
                  {telemetry.hikariPool}
                </div>
              </div>
            </div>

            {/* Live Telemetry Bar */}
            <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between text-label-sm font-label-sm text-on-surface-variant">
              <span id="telemetry-hikari">HikariCP Pool: 20/20 active</span>
              <span className="text-primary font-semibold" id="telemetry-p99">
                {telemetry.p99}
              </span>
              <span className="text-secondary">Distributed Lock: Redlock OK</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
