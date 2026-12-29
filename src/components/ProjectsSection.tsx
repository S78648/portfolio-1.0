"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { InspectionModal } from "@/components/InspectionModal";
import { useScene } from "@/components/SceneContext";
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
  accent: string;
}> = [
  { id: "all", label: "All (6)", domId: "btn-filter-all", accent: "#4edea3" },
  {
    id: "backend",
    label: "Java & Backend (4)",
    domId: "btn-filter-backend",
    accent: "#4cd7f6",
  },
  {
    id: "fullstack-erp",
    label: "Full-Stack AI & ERP (2)",
    domId: "btn-filter-enterprise",
    accent: "#ffb95f",
  },
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [expandedId, setExpandedId] = useState<string | null>(
    "autonomous-catalogue"
  );
  const { setSceneFocus, triggerImpulse } = useScene();

  const showBackend = filter === "all" || filter === "backend";
  const visibleOthers = OTHER_PROJECTS.filter(
    (p) => filter === "all" || p.category === filter
  );

  return (
    <>
      <section
        className="relative px-5 md:px-10 max-w-[1520px] mx-auto py-24 md:py-36"
        id="projects"
      >
        {/* Chapter Header + Animated layoutId Filter Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-b hairline pb-8 mb-14 items-end">
          <span
            aria-hidden="true"
            className="font-display text-[5.5rem] md:text-[8.5rem] font-bold leading-none text-white/[0.06] select-none lg:col-span-3"
            data-chapter-num
          >
            03
          </span>
          <div className="lg:col-span-9 flex flex-col xl:flex-row xl:items-end justify-between gap-6">
            <div className="space-y-2" data-reveal>
              <span className="font-code-md text-[11px] uppercase tracking-[0.16em] text-primary">
                {"// Worked & Active Projects"}
              </span>
              <h2 className="font-display font-bold tracking-[-0.035em] leading-[0.98] text-on-surface text-[clamp(2.2rem,5vw,4.4rem)]">
                Projects &amp;
                <br />
                <span className="text-on-surface-variant font-normal">
                  Engineering Case Studies
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full border hairline bg-white/[0.02] font-code-md text-[11px] uppercase tracking-wider shrink-0">
              {FILTER_TABS.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    className={`relative px-4 py-2 rounded-full transition-colors cursor-pointer ${
                      isActive
                        ? "text-[#070a10] font-semibold"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                    id={tab.domId}
                    onClick={() => {
                      setFilter(tab.id);
                      triggerImpulse(tab.accent);
                    }}
                    type="button"
                  >
                    {isActive && (
                      <motion.span
                        className="absolute inset-0 rounded-full"
                        layoutId="project-filter-pill"
                        style={{ backgroundColor: tab.accent }}
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Flagship Asymmetric Case Studies (Everise & Bling Inc.) */}
        <AnimatePresence mode="popLayout">
          {showBackend && (
            <div className="space-y-20 mb-20">
              {FEATURED_PROJECTS.map((project, idx) => {
                const isCyan = project.accent === "secondary";
                const accentHex = isCyan ? "#4cd7f6" : "#4edea3";
                const accentText = isCyan ? "text-secondary" : "text-primary";
                const surfaceClass = isCyan
                  ? "interactive-surface-cyan"
                  : "interactive-surface";

                return (
                  <motion.article
                    key={project.id}
                    animate={{ opacity: 1, y: 0 }}
                    className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 border-t hairline pt-10 md:pt-14 ${surfaceClass} px-2 md:px-4 -mx-2 md:-mx-4 group`}
                    exit={{ opacity: 0, y: -16 }}
                    initial={{ opacity: 0, y: 24 }}
                    layout
                    onMouseEnter={() => setSceneFocus(idx, accentHex)}
                    onMouseLeave={() => setSceneFocus(-1, null)}
                    transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {/* Narrative Column */}
                    <div
                      className={`lg:col-span-6 space-y-6 ${
                        idx === 1 ? "lg:order-2" : ""
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className={`font-code-md text-xs ${accentText}`}>
                            {project.index}
                          </span>
                          <span
                            className={`font-code-md text-[10px] uppercase tracking-[0.16em] ${accentText}`}
                          >
                            {project.badge}
                          </span>
                        </div>
                        <span className="font-code-md text-[11px] text-on-surface-variant">
                          {project.metaRight}
                        </span>
                      </div>

                      <h3 className="font-display text-3xl md:text-[2.8rem] font-bold leading-[1.02] tracking-[-0.03em] text-on-surface">
                        {project.title}
                      </h3>

                      <p className="text-body-lg text-on-surface-variant leading-relaxed">
                        {project.description}
                      </p>

                      <div className="space-y-4 pt-1">
                        {project.pillars.map((pillar) => (
                          <div
                            key={pillar.title}
                            className="border-l border-white/15 pl-4 space-y-1 group-hover:border-primary/40 transition-colors"
                          >
                            <div
                              className={`font-code-md text-[11px] uppercase tracking-wider font-semibold ${
                                pillar.accent === "secondary"
                                  ? "text-secondary"
                                  : "text-primary"
                              }`}
                            >
                              {pillar.title}
                            </div>
                            <p className="text-body-sm text-on-surface-variant leading-relaxed">
                              {pillar.body}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-3">
                        <div className="flex flex-wrap gap-x-3 gap-y-1.5 font-code-md text-[11px] uppercase tracking-wider text-on-surface-variant">
                          {project.stack.map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>

                        <button
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border font-code-md text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                            isCyan
                              ? "border-secondary/40 text-secondary hover:bg-secondary/15"
                              : "border-primary/40 text-primary hover:bg-primary/15"
                          }`}
                          data-cursor="TRACE"
                          onClick={() => {
                            triggerImpulse(accentHex);
                            setActiveModal(project.id);
                          }}
                          type="button"
                        >
                          <span className="material-symbols-outlined text-sm">
                            zoom_in
                          </span>
                          View Pattern
                        </button>
                      </div>
                    </div>

                    {/* Spatial Flow Blueprint Column */}
                    <div
                      className={`lg:col-span-6 flex flex-col justify-center ${
                        idx === 1 ? "lg:order-1" : ""
                      }`}
                    >
                      <div className="border hairline bg-[#0a0f18]/70 backdrop-blur-md p-6 md:p-8 space-y-5">
                        <div className="flex items-center justify-between border-b hairline pb-3 font-code-md text-[11px] uppercase tracking-[0.14em]">
                          <span className="text-on-surface-variant">
                            {project.flowTitle}
                          </span>
                          <span className={`${accentText} flex items-center gap-1.5`}>
                            <span
                              className="w-1.5 h-1.5 rounded-full pulse-dot"
                              style={{ backgroundColor: accentHex }}
                            />
                            {project.flowProtocol}
                          </span>
                        </div>

                        <div className="space-y-3 font-code-md text-xs">
                          {project.flowSteps.map((step, sIdx) => (
                            <div key={step.label} className="space-y-3">
                              <div
                                className={`p-3.5 border transition-colors ${
                                  step.highlight
                                    ? isCyan
                                      ? "border-secondary/45 bg-secondary/[0.08]"
                                      : "border-primary/45 bg-primary/[0.08]"
                                    : "hairline bg-white/[0.02]"
                                }`}
                              >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                                  <span
                                    className={
                                      step.highlight
                                        ? `${accentText} font-semibold`
                                        : "text-on-surface"
                                    }
                                  >
                                    {step.label}
                                  </span>
                                  {step.tag && (
                                    <span className="text-[11px] text-on-surface-variant">
                                      {step.tag}
                                    </span>
                                  )}
                                </div>
                              </div>
                              {sIdx < project.flowSteps.length - 1 && (
                                <div className="flex items-center justify-center text-white/30 text-xs">
                                  ↓
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </AnimatePresence>

        {/* Interactive Index Showcase for Remaining Projects (03–06) */}
        <div className="border-t hairline pt-6">
          <div className="font-code-md text-[11px] uppercase tracking-[0.16em] text-on-surface-variant mb-4">
            {"// Additional Systems, Builds & Roadmap"}
          </div>
          <div className="divide-y hairline border-b hairline">
            <AnimatePresence mode="popLayout">
              {visibleOthers.map((project, idx) => {
                const isOpen = expandedId === project.id;
                const accentHex =
                  project.accent === "secondary"
                    ? "#4cd7f6"
                    : project.accent === "tertiary"
                      ? "#ffb95f"
                      : "#4edea3";
                const accentClass =
                  project.accent === "secondary"
                    ? "text-secondary"
                    : project.accent === "tertiary"
                      ? "text-tertiary"
                      : project.accent === "muted"
                        ? "text-on-surface-variant"
                        : "text-primary";

                return (
                  <motion.div
                    key={project.id}
                    animate={{ opacity: 1 }}
                    className="py-6 interactive-surface px-2 md:px-4 -mx-2 md:-mx-4"
                    exit={{ opacity: 0 }}
                    initial={{ opacity: 0 }}
                    layout
                    onMouseEnter={() => setSceneFocus(idx + 2, accentHex)}
                    onMouseLeave={() => setSceneFocus(-1, null)}
                  >
                    <button
                      aria-expanded={isOpen}
                      className="w-full text-left grid grid-cols-1 md:grid-cols-12 gap-4 items-center cursor-pointer group"
                      data-cursor={isOpen ? "CLOSE" : "OPEN"}
                      onClick={() => {
                        triggerImpulse(accentHex);
                        setExpandedId(isOpen ? null : project.id);
                      }}
                      type="button"
                    >
                      <div className="md:col-span-1 font-code-md text-xs text-on-surface-variant">
                        {project.index}
                      </div>
                      <div className="md:col-span-6">
                        <h4 className="font-display text-2xl md:text-3xl font-semibold text-on-surface tracking-[-0.02em] group-hover:text-primary transition-colors">
                          {project.title}
                        </h4>
                      </div>
                      <div className="md:col-span-3 flex items-center md:justify-end">
                        <span
                          className={`font-code-md text-[10px] uppercase tracking-[0.16em] inline-flex items-center gap-1.5 ${accentClass}`}
                        >
                          {project.active && (
                            <span className="w-1.5 h-1.5 rounded-full bg-primary pulse-dot" />
                          )}
                          {project.badge}
                        </span>
                      </div>
                      <div className="md:col-span-2 flex md:justify-end font-code-md text-xs text-on-surface-variant">
                        <span className="material-symbols-outlined text-xl transition-transform duration-300" style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}>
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
                          transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-6 pb-2">
                            <div className="md:col-start-2 md:col-span-6 space-y-3">
                              <p className="text-body-md text-on-surface-variant leading-relaxed">
                                {project.description}
                              </p>
                              <div className="flex flex-wrap gap-x-4 gap-y-1 font-code-md text-[11px] uppercase tracking-wider text-on-surface-variant/85 pt-1">
                                {project.stack.map((tech) => (
                                  <span key={tech}>{tech}</span>
                                ))}
                              </div>
                            </div>
                            <div className="md:col-span-5 space-y-2.5 text-body-sm text-on-surface-variant border-l border-white/15 pl-4">
                              {project.points.map((pt) => (
                                <div key={pt.label}>
                                  <strong className="text-on-surface">
                                    {pt.label}:
                                  </strong>{" "}
                                  {pt.text}
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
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
        <div>Specification&lt;Referral&gt; spec = Specification</div>
        <div className="pl-4">.where(hasStatus(filter.status()))</div>
        <div className="pl-4">.and(createdAfter(filter.fromDate()))</div>
        <div className="pl-4">.and(matchesCandidateQuery(filter.search()));</div>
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
