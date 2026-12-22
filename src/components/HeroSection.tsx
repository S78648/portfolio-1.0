"use client";

import { usePortfolio } from "@/components/PortfolioContext";

export function HeroSection() {
  const { copyToClipboard } = usePortfolio();

  return (
    <section
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      id="hero"
    >
      {/* Left Column: Identity, Positioning & Core Pitch */}
      <div className="lg:col-span-7 space-y-6">
        <div className="flex flex-wrap items-center gap-2" data-hero-reveal>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/25 relative overflow-hidden">
            <span className="relative flex h-2 w-2">
              <span className="ping-slow absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="font-label-sm text-label-sm text-primary tracking-wider uppercase">
              Backend &amp; Full-Stack AI Roles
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

        <div className="space-y-3" data-hero-reveal>
          <h1 className="text-headline-xl-mobile sm:text-headline-xl font-headline-xl text-on-surface tracking-tight">
            Sumit Sirohi
          </h1>
          <p className="text-headline-sm sm:text-headline-md font-headline-md text-primary">
            Backend Engineer (Java &amp; Spring Boot) · Full-Stack AI Engineer
          </p>
        </div>

        <p
          className="text-body-lg font-body-lg text-on-surface-variant max-w-2xl leading-relaxed"
          data-hero-reveal
        >
          Software engineer with ~3 years of experience building scalable REST
          APIs, SQL-backed enterprise modules, real-time messaging systems, and
          AI-powered full-stack applications. Currently Founding Technical Lead
          at <strong className="text-on-surface">Stratisca</strong>, shipping an
          autonomous product catalogue platform with Next.js, Prisma, and
          PostgreSQL.
        </p>

        {/* Tech Pills Stack */}
        <div className="flex flex-wrap gap-2 pt-1" data-hero-reveal>
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-on-surface font-code-md text-code-md flex items-center gap-1.5 hover:border-primary/40 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Java
          </span>
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-on-surface font-code-md text-code-md flex items-center gap-1.5 hover:border-primary/40 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-primary"></span>Spring
            Boot
          </span>
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-on-surface font-code-md text-code-md hover:border-primary/40 transition-colors">
            Spring Security
          </span>
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-on-surface font-code-md text-code-md hover:border-primary/40 transition-colors">
            PostgreSQL
          </span>
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-secondary font-code-md text-code-md hover:border-secondary/40 transition-colors">
            Redis Pub/Sub
          </span>
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-secondary font-code-md text-code-md hover:border-secondary/40 transition-colors">
            WebSocket
          </span>
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-primary font-code-md text-code-md hover:border-primary/40 transition-colors">
            Next.js &amp; Prisma
          </span>
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-on-surface font-code-md text-code-md hover:border-primary/40 transition-colors">
            Docker
          </span>
          <span className="px-2.5 py-1 rounded bg-surface-container-high border border-outline-variant/30 text-tertiary font-code-md text-code-md hover:border-tertiary/40 transition-colors">
            AWS S3
          </span>
        </div>

        {/* Action CTAs & Direct Recruiter Links */}
        <div className="flex flex-wrap items-center gap-3 pt-3" data-hero-reveal>
          <a
            className="px-5 py-2.5 rounded bg-primary text-on-primary font-body-md font-semibold hover:bg-primary-fixed-dim transition-all flex items-center gap-2 hover:shadow-[0_0_20px_rgba(78,222,163,0.3)] active:scale-95"
            data-magnetic="true"
            href="#projects"
          >
            <span>View Experience &amp; Projects</span>
            <span className="material-symbols-outlined text-sm">
              arrow_forward
            </span>
          </a>
          <a
            className="px-4 py-2.5 rounded bg-surface-container-high hover:bg-surface-container-highest border border-outline-variant/40 text-on-surface font-code-md text-code-md transition-all flex items-center gap-2 active:scale-95"
            href="https://www.linkedin.com/in/sumit-sirohi-49458b14b/"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="material-symbols-outlined text-sm text-secondary">
              connect_without_contact
            </span>
            <span>LinkedIn</span>
          </a>
          <a
            className="px-4 py-2.5 rounded bg-surface-container-high hover:bg-surface-container-highest border border-outline-variant/40 text-on-surface font-code-md text-code-md transition-all flex items-center gap-2 active:scale-95"
            href="https://github.com/S78648"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="material-symbols-outlined text-sm text-primary">
              code
            </span>
            <span>GitHub</span>
          </a>
          <a
            className="px-4 py-2.5 rounded bg-surface-container-high hover:bg-surface-container-highest border border-outline-variant/40 text-on-surface font-code-md text-code-md transition-all flex items-center gap-2 active:scale-95"
            href="https://www.hackerrank.com/profile/Sumit_Sirohi"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="material-symbols-outlined text-sm text-tertiary">
              military_tech
            </span>
            <span>HackerRank</span>
          </a>
          <div className="flex items-center gap-1">
            <a
              className="px-4 py-2.5 rounded bg-surface-container-high hover:bg-surface-container-highest border border-outline-variant/40 text-on-surface font-code-md text-code-md transition-all flex items-center gap-2 active:scale-95"
              href="mailto:sirohisumit4@gmail.com"
            >
              <span className="material-symbols-outlined text-sm text-primary">
                mail
              </span>
              <span className="hidden sm:inline">sirohisumit4@gmail.com</span>
              <span className="sm:hidden">Email</span>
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

        {/* Quick Verified Facts Grid */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-outline-variant/20"
          data-hero-reveal
        >
          <div className="p-3 rounded bg-surface-container-lowest border border-outline-variant/20 interactive-card">
            <div className="text-label-sm font-label-sm text-on-surface-variant">
              EXPERIENCE
            </div>
            <div className="text-headline-sm font-headline-sm text-on-surface mt-0.5">
              ~3 Yrs
            </div>
            <div className="text-label-sm font-label-sm text-primary">
              Jan 2024 – Present
            </div>
          </div>
          <div className="p-3 rounded bg-surface-container-lowest border border-outline-variant/20 interactive-card">
            <div className="text-label-sm font-label-sm text-on-surface-variant">
              EDUCATION
            </div>
            <div className="text-headline-sm font-headline-sm text-primary mt-0.5">
              B.Tech &apos;21
            </div>
            <div className="text-label-sm font-label-sm text-on-surface-variant">
              CS · 7.2 CGPA
            </div>
          </div>
          <div className="p-3 rounded bg-surface-container-lowest border border-outline-variant/20 interactive-card">
            <div className="text-label-sm font-label-sm text-on-surface-variant">
              ACHIEVEMENT
            </div>
            <div className="text-headline-sm font-headline-sm text-secondary mt-0.5">
              GATE 2022
            </div>
            <div className="text-label-sm font-label-sm text-on-surface-variant">
              CS/IT Qualified
            </div>
          </div>
          <div className="p-3 rounded bg-surface-container-lowest border border-outline-variant/20 interactive-card">
            <div className="text-label-sm font-label-sm text-on-surface-variant">
              LOCATION
            </div>
            <div className="text-headline-sm font-headline-sm text-on-surface mt-0.5">
              India
            </div>
            <div className="text-label-sm font-label-sm text-tertiary">
              IST (UTC +05:30)
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Reference Architecture Diagram */}
      <div className="lg:col-span-5" data-hero-card>
        <div className="rounded-lg bg-surface-container-low border border-outline-variant/40 p-5 shadow-2xl relative overflow-hidden backdrop-blur-md scanline-overlay">
          {/* Terminal Header */}
          <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-error/70"></span>
              <span className="w-3 h-3 rounded-full bg-tertiary/70"></span>
              <span className="w-3 h-3 rounded-full bg-primary/70"></span>
              <span className="font-code-md text-code-md text-on-surface-variant ml-2">
                reference-architecture.blueprint
              </span>
            </div>
            <span className="font-label-sm text-label-sm text-primary flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="ping-slow absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              PATTERN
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
                    Web / Mobile Clients
                  </div>
                  <div className="text-on-surface-variant text-label-sm">
                    REST APIs · WebSocket / Socket.IO
                  </div>
                </div>
              </div>
              <span className="text-label-sm font-label-sm text-secondary bg-secondary/10 px-2 py-0.5 rounded border border-secondary/20">
                Ingress
              </span>
            </div>

            {/* Connection 1 */}
            <div className="relative flex justify-center items-center py-0.5 -my-2">
              <div className="w-0.5 h-6 bg-gradient-to-b from-secondary/40 to-primary/40 relative flex justify-center">
                <div className="absolute w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_#4edea3] packet-down-fast"></div>
              </div>
              <span className="text-primary text-[11px] ml-4 font-mono bg-surface-container-low px-1.5 py-0.2 rounded border border-primary/20">
                ▼ JWT Auth &amp; API Gateway
              </span>
            </div>

            {/* Node 2: Security & Middleware */}
            <div className="p-3 rounded bg-surface-container-high border border-primary/30 flex items-center justify-between relative transition-all hover:border-primary/60">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-primary text-base">
                  security
                </span>
                <div>
                  <div className="text-on-surface font-semibold text-code-md">
                    Auth, Validation &amp; Auditing
                  </div>
                  <div className="text-on-surface-variant text-label-sm">
                    Spring Security · RBAC · AOP Logging
                  </div>
                </div>
              </div>
              <span className="text-label-sm font-label-sm text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
                Guard
              </span>
            </div>

            {/* Connection 2 */}
            <div className="relative flex justify-center items-center py-0.5 -my-2">
              <div className="w-0.5 h-6 bg-gradient-to-b from-primary/50 to-primary/30 relative flex justify-center">
                <div className="absolute w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_#4cd7f6] packet-down-delayed"></div>
              </div>
              <span className="text-primary text-[11px] ml-4 font-mono bg-surface-container-low px-1.5 py-0.2 rounded border border-primary/20">
                ▼ Service Layer &amp; AI Orchestration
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
                    Application Services
                  </span>
                </div>
                <span className="text-label-sm font-label-sm text-on-surface-variant">
                  Spring Boot / Next.js
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-label-sm font-label-sm">
                <div className="p-1.5 rounded bg-surface-container-lowest border border-outline-variant/20 text-on-surface-variant hover:text-on-surface transition-colors">
                  • JPA Specs / Prisma ORM
                </div>
                <div className="p-1.5 rounded bg-surface-container-lowest border border-outline-variant/20 text-on-surface-variant hover:text-on-surface transition-colors">
                  • AI Workflows &amp; Batch Imports
                </div>
              </div>
            </div>

            {/* Connector Split */}
            <div className="flex justify-around -my-1 text-xs">
              <span className="text-secondary flex items-center gap-1 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary pulse-dot"></span>
                ↙ Cache / Pub/Sub
              </span>
              <span className="text-tertiary flex items-center gap-1 font-mono">
                Storage &amp; SQL ↘
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary pulse-dot"></span>
              </span>
            </div>

            {/* Dual Backend Nodes */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded bg-surface-container border border-secondary/30 transition-all hover:border-secondary hover:shadow-[0_0_12px_rgba(76,215,246,0.15)]">
                <div className="flex items-center gap-1.5 text-secondary font-semibold text-code-md mb-1">
                  <span className="material-symbols-outlined text-sm">
                    cached
                  </span>
                  <span>Redis</span>
                </div>
                <p className="text-label-sm font-label-sm text-on-surface-variant">
                  Pub/Sub Event Fanout · Recent-Message Cache
                </p>
              </div>
              <div className="p-3 rounded bg-surface-container border border-tertiary/30 transition-all hover:border-tertiary hover:shadow-[0_0_12px_rgba(255,185,95,0.15)]">
                <div className="flex items-center gap-1.5 text-tertiary font-semibold text-code-md mb-1">
                  <span className="material-symbols-outlined text-sm">
                    database
                  </span>
                  <span>SQL &amp; Object Store</span>
                </div>
                <p className="text-label-sm font-label-sm text-on-surface-variant">
                  PostgreSQL · SQL Server · AWS S3
                </p>
              </div>
            </div>

            {/* Footer Note */}
            <div className="pt-3 border-t border-outline-variant/30 flex items-center justify-between text-label-sm font-label-sm text-on-surface-variant">
              <span>Illustrative stack flow</span>
              <span className="text-primary font-semibold">
                Dockerized · OpenAPI Documented
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
