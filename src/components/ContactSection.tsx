"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePortfolio } from "@/components/PortfolioContext";
import { useScene } from "@/components/SceneContext";
import { PROFILE } from "@/data/portfolio";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

interface ConsoleOutput {
  ok: boolean;
  statusLabel: string;
  roundTripMs: number;
  message: string;
}

export function ContactSection() {
  const { copyToClipboard, showToast } = usePortfolio();
  const { triggerImpulse } = useScene();
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [consoleOutput, setConsoleOutput] = useState<ConsoleOutput | null>(
    null
  );
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  async function handleRpcSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);
    const body = new URLSearchParams();

    formData.forEach((value, key) => {
      if (typeof value === "string") {
        body.append(key, value);
      }
    });

    setStatus("submitting");
    const startedAt = Date.now();

    try {
      const response = await fetch(PROFILE.formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body,
      });

      const roundTripMs = Date.now() - startedAt;

      if (response.ok) {
        setStatus("success");
        setConsoleOutput({
          ok: true,
          statusLabel: "HTTP 200 OK",
          roundTripMs,
          message: `// Message sent to ${PROFILE.email} via Formspree`,
        });
        triggerImpulse("#4edea3");
        showToast("Message sent successfully!");
        form.reset();

        if (resetTimerRef.current !== null) {
          window.clearTimeout(resetTimerRef.current);
        }
        resetTimerRef.current = window.setTimeout(() => {
          setStatus("idle");
          resetTimerRef.current = null;
        }, 4000);
      } else {
        let errorMessage = `Could not send message. Please email ${PROFILE.email} directly.`;
        try {
          const data = (await response.json()) as {
            error?: string;
            errors?: Array<{ message?: string }>;
          };
          errorMessage =
            data.error || data.errors?.[0]?.message || errorMessage;
        } catch {
          // Non-JSON error body
        }

        setStatus("error");
        setConsoleOutput({
          ok: false,
          statusLabel: `HTTP ${response.status || "ERR"}`,
          roundTripMs,
          message: `// ${errorMessage}`,
        });
        showToast("Message failed to send. Please try again.");
      }
    } catch {
      const roundTripMs = Date.now() - startedAt;
      setStatus("error");
      setConsoleOutput({
        ok: false,
        statusLabel: "NETWORK ERR",
        roundTripMs,
        message: `// Could not send message. Please email ${PROFILE.email} directly.`,
      });
      showToast("Message failed to send. Please try again.");
    }
  }

  const buttonDisabled = status === "submitting" || status === "success";
  const buttonIcon =
    status === "submitting"
      ? "sync"
      : status === "success"
        ? "verified"
        : status === "error"
          ? "error"
          : "send";
  const buttonLabel =
    status === "submitting"
      ? "SENDING MESSAGE..."
      : status === "success"
        ? "MESSAGE SENT"
        : status === "error"
          ? "RETRY SEND"
          : "Send Message";

  return (
    <section
      className="relative px-5 md:px-10 max-w-[1520px] mx-auto pt-24 md:pt-36 pb-20"
      id="contact"
    >
      {/* Oversized Display Invitation */}
      <div className="border-b hairline pb-12 mb-14 space-y-4" data-reveal>
        <div className="flex items-center justify-between font-code-md text-[11px] uppercase tracking-[0.16em]">
          <span className="text-primary">{"// 07 — Get In Touch"}</span>
          <span className="text-on-surface-variant hidden sm:inline">
            {PROFILE.location} · {PROFILE.timezone}
          </span>
        </div>
        <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.9] text-on-surface text-[clamp(3rem,9.2vw,8rem)]">
          Let&apos;s <span className="text-stroke-subtle">Connect</span>
        </h2>
        <p className="text-body-lg text-on-surface-variant max-w-2xl pt-2">
          Open to Backend Engineer (Java &amp; Spring Boot) and Full-Stack AI
          Engineer roles. Reach out directly via email, LinkedIn, or the form.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Direct Channels Ledger */}
        <div className="lg:col-span-5 divide-y hairline border-t border-b hairline font-code-md text-xs" data-reveal>
          <div className="py-5 flex items-center justify-between gap-3">
            <a
              className="text-on-surface hover:text-primary transition-colors truncate"
              href={`mailto:${PROFILE.email}`}
            >
              {PROFILE.email}
            </a>
            <button
              className="text-[11px] text-primary hover:underline cursor-pointer shrink-0"
              data-cursor="COPY"
              onClick={() => {
                triggerImpulse("#4edea3");
                copyToClipboard(PROFILE.email, "Email copied!");
              }}
              type="button"
            >
              COPY
            </button>
          </div>

          <div className="py-5 flex items-center justify-between gap-3">
            <a
              className="text-on-surface hover:text-secondary transition-colors truncate"
              href={PROFILE.github}
              rel="noopener noreferrer"
              target="_blank"
            >
              {PROFILE.githubLabel}
            </a>
            <button
              className="text-[11px] text-secondary hover:underline cursor-pointer shrink-0"
              data-cursor="COPY"
              onClick={() =>
                copyToClipboard(PROFILE.github, "GitHub URL copied!")
              }
              type="button"
            >
              COPY
            </button>
          </div>

          <a
            className="py-5 flex items-center justify-between gap-3 text-on-surface hover:text-primary transition-colors"
            href={PROFILE.linkedin}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="truncate">{PROFILE.linkedinLabel}</span>
            <span className="text-[11px] text-primary shrink-0">NETWORK ↗</span>
          </a>

          <a
            className="py-5 flex items-center justify-between gap-3 text-on-surface hover:text-tertiary transition-colors"
            href={PROFILE.hackerrank}
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="truncate">{PROFILE.hackerrankLabel}</span>
            <span className="text-[11px] text-tertiary shrink-0">GOLD ↗</span>
          </a>

          <div className="py-5 flex items-center justify-between gap-3 text-[11px] text-on-surface-variant">
            <span>Location: {PROFILE.location}</span>
            <span className="text-tertiary">Timezone: {PROFILE.timezone}</span>
          </div>
        </div>

        {/* Right: Sharp Frameless Terminal Dispatch Form */}
        <div className="lg:col-span-7" data-reveal>
          <div className="border hairline bg-[#0a0f18]/80 backdrop-blur-md p-6 md:p-8 space-y-5 scanline-overlay">
            <div className="flex items-center justify-between border-b hairline pb-3">
              <div className="flex items-center gap-2 font-code-md text-xs text-primary">
                <span className="material-symbols-outlined text-sm">
                  terminal
                </span>
                <span>contact.dispatch</span>
                <span className="w-1.5 h-3.5 bg-primary inline-block cursor-blink" />
              </div>
              <span className="font-code-md text-[10px] uppercase tracking-wider text-on-surface-variant">
                HTTPS / Formspree
              </span>
            </div>

            <form
              action={PROFILE.formspreeEndpoint}
              className="space-y-4"
              id="rpc-dispatch-form"
              method="POST"
              onSubmit={handleRpcSubmit}
            >
              <input
                name="_subject"
                type="hidden"
                value="New Portfolio Message — Sumit Sirohi"
              />
              <input
                name="_gotcha"
                style={{ display: "none" }}
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    className="font-code-md text-[11px] text-on-surface-variant flex items-center gap-1"
                    htmlFor="caller-identity"
                  >
                    <span className="text-primary">&gt;</span> name
                  </label>
                  <input
                    className="w-full bg-[#070a10] border hairline px-3.5 py-2.5 text-on-surface font-code-md text-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    id="caller-identity"
                    name="caller_identity"
                    placeholder="Your Name / Company"
                    required
                    type="text"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    className="font-code-md text-[11px] text-on-surface-variant flex items-center gap-1"
                    htmlFor="caller-email"
                  >
                    <span className="text-primary">&gt;</span> email
                  </label>
                  <input
                    className="w-full bg-[#070a10] border hairline px-3.5 py-2.5 text-on-surface font-code-md text-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                    id="caller-email"
                    name="email"
                    placeholder="you@company.com"
                    required
                    type="email"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  className="font-code-md text-[11px] text-on-surface-variant flex items-center gap-1"
                  htmlFor="payload-intent"
                >
                  <span className="text-primary">&gt;</span> inquiry_type
                </label>
                <select
                  className="w-full bg-[#070a10] border hairline px-3.5 py-2.5 text-on-surface font-code-md text-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                  defaultValue="backend_role"
                  id="payload-intent"
                  name="payload_intent"
                >
                  <option value="backend_role">
                    Backend Engineer Role (Java / Spring Boot)
                  </option>
                  <option value="fullstack_ai_role">
                    Full-Stack AI Engineer Role
                  </option>
                  <option value="contract">
                    Contract / Freelance Opportunity
                  </option>
                  <option value="collaboration">
                    Project / Technical Collaboration
                  </option>
                  <option value="general">General Inquiry</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  className="font-code-md text-[11px] text-on-surface-variant flex items-center gap-1"
                  htmlFor="caller-message"
                >
                  <span className="text-primary">&gt;</span> message
                </label>
                <textarea
                  className="w-full bg-[#070a10] border hairline px-3.5 py-2.5 text-on-surface font-code-md text-xs focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-colors"
                  id="caller-message"
                  name="message"
                  placeholder="Share role details, tech stack, or how we can work together..."
                  required
                  rows={4}
                />
              </div>

              {consoleOutput && (
                <div
                  className="p-3.5 border border-primary/30 bg-[#070a10] font-code-md text-[11px] space-y-1"
                  id="rpc-console-output"
                >
                  <div
                    className={`flex items-center justify-between ${
                      consoleOutput.ok ? "text-primary" : "text-error"
                    }`}
                  >
                    <span>{consoleOutput.statusLabel}</span>
                    <span>{consoleOutput.roundTripMs}ms</span>
                  </div>
                  <div className="text-on-surface-variant">
                    {consoleOutput.message}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="font-code-md text-[11px] text-on-surface-variant">
                  Direct replies via email
                </span>
                <button
                  className={`px-6 py-2.5 rounded-full bg-primary text-[#070a10] font-code-md text-xs font-semibold uppercase tracking-wider hover:bg-primary-fixed transition-all flex items-center gap-2 active:scale-95 cursor-pointer ${
                    buttonDisabled ? "opacity-80" : ""
                  }`}
                  data-magnetic="true"
                  disabled={buttonDisabled}
                  id="rpc-submit-btn"
                  type="submit"
                >
                  <span
                    className={`material-symbols-outlined text-sm ${
                      status === "submitting" ? "animate-spin" : ""
                    }`}
                    id="rpc-btn-icon"
                  >
                    {buttonIcon}
                  </span>
                  <span id="rpc-btn-text">{buttonLabel}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
