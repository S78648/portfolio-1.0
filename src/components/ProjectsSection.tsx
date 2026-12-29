"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { InspectionModal } from "@/components/InspectionModal";
import {
  FEATURED_PROJECTS,
  OTHER_PROJECTS,
  type ActiveModal,
  type ProjectCategory,
} from "@/data/portfolio";

const FILTER_TABS: Array<{
  id: ProjectCategory;
  label: string;
  domId: string;
}> = [
  { id: "all", label: "All (6)", domId: "btn-filter-all" },
  { id: "backend", label: "Java & Backend (4)", domId: "btn-filter-backend" },
  {
    id: "fullstack-erp",
    label: "Full-Stack AI & ERP (2)",
    domId: "btn-filter-enterprise",
  },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [expandedId, setExpandedId] = useState<string | null>(
    "autonomous-catalogue"
  );

  const showBackend = filter === "all" || filter === "backend";
  const visibleOthers = OTHER_PROJECTS.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <>
      <section className="space-y-8" id="projects">
        <div className="space-y-4 border-b border-white/12 pb-6">
          <div className="space-y-2">
            <div className="font-code-md text-[11px] uppercase tracking-[0.16em] text-neutral-400">
              03 / Earth · Case Studies
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-white leading-tight">
              Projects &amp; Engineering Case Studies
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 font-code-md text-[10px] uppercase tracking-wider">
            {FILTER_TABS.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  className={`px-3.5 py-1.5 rounded-full border transition-colors cursor-pointer ${
                    isActive
                      ? "bg-white text-black border-white font-semibold"
                      : "border-white/15 text-neutral-400 hover:text-white hover:border-white/40"
                  }`}
                  id={tab.domId}
                  onClick={() => setFilter(tab.id)}
                  type="button"
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Flagship Case Studies */}
        {showBackend && (
          <div className="divide-y divide-white/12 border-b border-white/12">
            {FEATURED_PROJECTS.map((project) => (
              <article key={project.id} className="py-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 font-code-md text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-neutral-500">{project.index}</span>
                    <span className="text-neutral-300">{project.badge}</span>
                  </div>
                  <span className="font-code-md text-[10px] text-neutral-500">
                    {project.metaRight}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                  {project.title}
                </h3>

                <p className="text-[15px] text-neutral-300 leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-3">
                  {project.pillars.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="border-l border-white/20 pl-3.5 space-y-0.5 text-sm"
                    >
                      <div className="text-white font-medium">{pillar.title}</div>
                      <p className="text-neutral-400 leading-relaxed">
                        {pillar.body}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Clean Monochrome Flow Box */}
                <div className="border border-white/12 bg-[#0a0a0a] p-4 space-y-2.5 font-code-md text-[11px]">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2 text-neutral-400 uppercase tracking-wider">
                    <span>{project.flowTitle}</span>
                    <span className="text-white">{project.flowProtocol}</span>
                  </div>
                  {project.flowSteps.map((step, sIdx) => (
                    <div key={step.label} className="space-y-2">
                      <div
                        className={`px-3 py-2 border flex flex-col sm:flex-row sm:items-center justify-between gap-1 ${
                          step.highlight
                            ? "border-white/40 bg-white/[0.06] text-white"
                            : "border-white/10 text-neutral-300"
                        }`}
                      >
                        <span>{step.label}</span>
                        {step.tag && (
                          <span className="text-neutral-400 text-[10px]">
                            {step.tag}
                          </span>
                        )}
                      </div>
                      {sIdx < project.flowSteps.length - 1 && (
                        <div className="text-center text-neutral-600">↓</div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 border border-white/12 bg-[#0a0a0a] font-code-md text-[10px] uppercase tracking-wider text-neutral-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <button
                    className="px-3.5 py-1.5 rounded-full border border-white/25 text-white hover:bg-white hover:text-black font-code-md text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
                    onClick={() => setActiveModal(project.id)}
                    type="button"
                  >
                    View Pattern
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Additional Projects Accordion */}
        <div className="space-y-2">
          <div className="font-code-md text-[10px] uppercase tracking-[0.16em] text-neutral-500">
            Additional Systems, Builds &amp; Roadmap
          </div>
          <div className="divide-y divide-white/12 border-t border-b border-white/12">
            {visibleOthers.map((project) => {
              const isOpen = expandedId === project.id;
              return (
                <div key={project.id} className="py-4">
                  <button
                    aria-expanded={isOpen}
                    className="w-full text-left flex items-center justify-between gap-3 cursor-pointer group"
                    onClick={() => setExpandedId(isOpen ? null : project.id)}
                    type="button"
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span className="font-code-md text-[11px] text-neutral-500 shrink-0">
                        {project.index}
                      </span>
                      <h4 className="font-display text-lg font-semibold text-white group-hover:text-neutral-300 transition-colors truncate">
                        {project.title}
                      </h4>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline font-code-md text-[9px] uppercase tracking-[0.16em] text-neutral-400">
                        {project.badge}
                      </span>
                      <span
                        className="material-symbols-outlined text-lg text-neutral-400 transition-transform"
                        style={{
                          transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                        }}
                      >
                        add
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        animate={{ opacity: 1, height: "auto" }}
                        className="overflow-hidden"
                        exit={{ opacity: 0, height: 0 }}
                        initial={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="pt-4 pl-7 space-y-3 text-sm text-neutral-300">
                          <p className="leading-relaxed">
                            {project.description}
                          </p>
                          <div className="space-y-1.5 text-neutral-400">
                            {project.points.map((pt) => (
                              <div key={pt.label}>
                                <strong className="text-white font-medium">
                                  {pt.label}:
                                </strong>{" "}
                                {pt.text}
                              </div>
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-2 pt-1">
                            {project.stack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 border border-white/12 bg-[#0a0a0a] font-code-md text-[10px] uppercase tracking-wider text-neutral-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <InspectionModal
        accent="primary"
        closeLabel="Close Pattern"
        icon="schema"
        id="modal-everise"
        isOpen={activeModal === "everise"}
        onClose={() => setActiveModal(null)}
        title="Illustrative Pattern — Dynamic JPA Filtering"
      >
        <div className="text-white">
          {"// Representative Specification pattern (not production code)"}
        </div>
        <div>Specification&lt;Referral&gt; spec = Specification</div>
        <div className="pl-4">.where(hasStatus(filter.status()))</div>
        <div className="pl-4">.and(createdAfter(filter.fromDate()))</div>
        <div className="pl-4">.and(matchesCandidateQuery(filter.search()));</div>
        <div className="text-neutral-300 pt-2">
          {"// Paired with Spring AOP @Around advice for audit logging"}
        </div>
        <div className="text-neutral-400">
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
        <div className="text-white">
          {"// Representative cross-node fanout flow (not production code)"}
        </div>
        <div>1. Client sends message over WebSocket / Socket.IO</div>
        <div>2. Service persists message &amp; updates recent-message cache</div>
        <div>3. Service publishes event to Redis Pub/Sub room channel</div>
        <div>4. Subscribed server instances push update to active clients</div>
        <div>5. History reads hit Redis cache first, falling back to DB</div>
        <div className="text-neutral-300 pt-2">
          Decouples live delivery from a single application instance.
        </div>
      </InspectionModal>
    </>
  );
}
