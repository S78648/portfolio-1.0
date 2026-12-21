"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePortfolio } from "@/components/PortfolioContext";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

interface ConsoleOutput {
  ok: boolean;
  statusLabel: string;
  roundTripMs: number;
  message: string;
}

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mdeejjnk";

export function ContactSection() {
  const { copyToClipboard, showToast } = usePortfolio();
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
      const response = await fetch(FORMSPREE_ENDPOINT, {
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
          statusLabel: "RPC Status: 200 OK",
          roundTripMs,
          message: "// Packet dispatched to sirohisumit4@gmail.com via Formspree",
        });
        showToast("RPC Packet successfully dispatched!");
        form.reset();

        if (resetTimerRef.current !== null) {
          window.clearTimeout(resetTimerRef.current);
        }
        resetTimerRef.current = window.setTimeout(() => {
          setStatus("idle");
          resetTimerRef.current = null;
        }, 4000);
      } else {
        let errorMessage =
          "Transport failure. Please email sirohisumit4@gmail.com directly.";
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
          statusLabel: `RPC Status: ${response.status || "ERR"}`,
          roundTripMs,
          message: `// ${errorMessage}`,
        });
        showToast("RPC dispatch failed. Please try again.");
      }
    } catch {
      const roundTripMs = Date.now() - startedAt;
      setStatus("error");
      setConsoleOutput({
        ok: false,
        statusLabel: "RPC Status: ERR",
        roundTripMs,
        message:
          "// Transport failure. Please email sirohisumit4@gmail.com directly.",
      });
      showToast("RPC dispatch failed. Please try again.");
    }
  }

  const buttonBgClass =
    status === "success" ? "bg-primary-container" : "bg-primary";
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
      ? "TRANSMITTING PACKET..."
      : status === "success"
        ? "HTTP 200 ACKNOWLEDGED"
        : status === "error"
          ? "RETRY DISPATCH"
          : "Dispatch RPC Packet";

  return (
    <section className="space-y-8" id="contact">
      {/* Credentials Banner Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/30 flex items-center gap-3 interactive-card">
          <span className="p-2.5 rounded bg-primary/10 border border-primary/20 text-primary material-symbols-outlined">
            workspace_premium
          </span>
          <div>
            <div className="text-headline-sm font-headline-sm text-on-surface">
              GATE 2022 Qualified
            </div>
            <div className="text-label-sm font-label-sm text-on-surface-variant">
              Computer Science &amp; IT National Examination
            </div>
          </div>
        </div>
        <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/30 flex items-center gap-3 interactive-card">
          <span className="p-2.5 rounded bg-tertiary/10 border border-tertiary/20 text-tertiary material-symbols-outlined">
            military_tech
          </span>
          <div>
            <div className="text-headline-sm font-headline-sm text-on-surface">
              HackerRank Gold Badges
            </div>
            <div className="text-label-sm font-label-sm text-on-surface-variant">
              Java • Problem Solving (Algorithms)
            </div>
          </div>
        </div>
        <div className="p-4 rounded-lg bg-surface-container-low border border-outline-variant/30 flex items-center gap-3 interactive-card">
          <span className="p-2.5 rounded bg-secondary/10 border border-secondary/20 text-secondary material-symbols-outlined">
            school
          </span>
          <div>
            <div className="text-headline-sm font-headline-sm text-on-surface">
              B.Tech Computer Science
            </div>
            <div className="text-label-sm font-label-sm text-on-surface-variant">
              S.C.R.I.E.T • 7.2 CGPA • Class of 2023
            </div>
          </div>
        </div>
      </div>

      {/* Desktop 2-Column Contact Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
        {/* Left Column: Coordinates & Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">
              {"// Connect With Engineer"}
            </span>
            <h2 className="text-headline-lg font-headline-lg text-on-surface mt-1">
              Initiate RPC Handshake
            </h2>
            <p className="text-body-md font-body-md text-on-surface-variant mt-2">
              Available for full-time backend engineering roles, microservice
              architecture consultations, and high-throughput systems scaling.
            </p>
          </div>
          <div className="space-y-3 font-code-md text-code-md">
            {/* Email Copy Card */}
            <div className="p-3.5 rounded bg-surface-container-low border border-outline-variant/30 hover:border-primary/50 text-on-surface flex items-center justify-between transition-all group">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-base">
                  alternate_email
                </span>
                <a className="hover:underline" href="mailto:sirohisumit4@gmail.com">
                  sirohisumit4@gmail.com
                </a>
              </div>
              <button
                className="text-label-sm font-label-sm text-primary hover:text-primary-fixed bg-primary/10 px-2 py-1 rounded transition-colors active:scale-95 cursor-pointer"
                onClick={() =>
                  copyToClipboard("sirohisumit4@gmail.com", "Email copied!")
                }
                type="button"
              >
                COPY
              </button>
            </div>
            {/* GitHub Copy Card */}
            <div className="p-3.5 rounded bg-surface-container-low border border-outline-variant/30 hover:border-secondary/50 text-on-surface flex items-center justify-between transition-all group">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary text-base">
                  terminal
                </span>
                <a
                  className="hover:underline"
                  href="https://github.com/S78648"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  github.com/S78648
                </a>
              </div>
              <button
                className="text-label-sm font-label-sm text-secondary hover:text-secondary-fixed bg-secondary/10 px-2 py-1 rounded transition-colors active:scale-95 cursor-pointer"
                onClick={() =>
                  copyToClipboard(
                    "https://github.com/S78648",
                    "GitHub URL copied!"
                  )
                }
                type="button"
              >
                COPY
              </button>
            </div>
            {/* LinkedIn Card */}
            <a
              className="p-3.5 rounded bg-surface-container-low border border-outline-variant/30 hover:border-primary/50 text-on-surface flex items-center justify-between transition-all"
              href="https://www.linkedin.com/in/sumit-sirohi-49458b14b/"
              rel="noopener noreferrer"
              target="_blank"
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-base">
                  connect_without_contact
                </span>
                <span>linkedin.com/in/sumit-sirohi</span>
              </div>
              <span className="text-label-sm font-label-sm text-primary">
                NETWORK
              </span>
            </a>
            <div className="p-3.5 rounded bg-surface-container-lowest border border-outline-variant/20 text-on-surface-variant flex items-center justify-between text-label-sm font-label-sm">
              <span>Primary Node: Meerut / Delhi-NCR, India</span>
              <span className="text-tertiary">Timezone: IST (UTC+05:30)</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Terminal Dispatch Form */}
        <div className="lg:col-span-7">
          <div className="rounded-lg bg-surface-container-low border border-outline-variant/40 p-6 space-y-4 scanline-overlay relative">
            <div className="flex items-center justify-between border-b border-outline-variant/30 pb-3">
              <div className="flex items-center gap-2 font-code-md text-code-md text-primary">
                <span className="material-symbols-outlined text-sm">
                  terminal
                </span>
                <span>terminal.dispatch.rpc.v1</span>
                <span className="w-1.5 h-3.5 bg-primary inline-block cursor-blink"></span>
              </div>
              <span className="text-label-sm font-label-sm text-on-surface-variant">
                TLS_AES_256_GCM_SHA384
              </span>
            </div>
            <form
              action={FORMSPREE_ENDPOINT}
              className="space-y-4"
              id="rpc-dispatch-form"
              method="POST"
              onSubmit={handleRpcSubmit}
            >
              <input
                name="_subject"
                type="hidden"
                value="New RPC Dispatch — Portfolio Contact"
              />
              <input
                name="_gotcha"
                style={{ display: "none" }}
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label
                    className="font-code-md text-label-sm text-on-surface-variant flex items-center gap-1"
                    htmlFor="caller-identity"
                  >
                    <span className="text-primary">&gt;</span> caller_identity
                  </label>
                  <input
                    className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded px-3 py-2 text-on-surface font-code-md text-code-md focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors"
                    id="caller-identity"
                    name="caller_identity"
                    placeholder="Engineering Lead / Recruiter Name"
                    required
                    type="text"
                  />
                </div>
                <div className="space-y-1">
                  <label
                    className="font-code-md text-label-sm text-on-surface-variant flex items-center gap-1"
                    htmlFor="caller-email"
                  >
                    <span className="text-primary">&gt;</span>{" "}
                    return_socket_address
                  </label>
                  <input
                    className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded px-3 py-2 text-on-surface font-code-md text-code-md focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors"
                    id="caller-email"
                    name="email"
                    placeholder="contact@company.domain"
                    required
                    type="email"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label
                  className="font-code-md text-label-sm text-on-surface-variant flex items-center gap-1"
                  htmlFor="payload-intent"
                >
                  <span className="text-primary">&gt;</span> payload_intent
                </label>
                <select
                  className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded px-3 py-2 text-on-surface font-code-md text-code-md focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors"
                  defaultValue="hiring"
                  id="payload-intent"
                  name="payload_intent"
                >
                  <option value="hiring">
                    Full-Time Backend Engineering Opportunity
                  </option>
                  <option value="contract">
                    Contract / Freelance Engagement
                  </option>
                  <option value="consulting">
                    System Architecture Consulting
                  </option>
                  <option value="code_review">
                    Codebase Audit / Query Optimization
                  </option>
                  <option value="rfc_discussion">
                    Technical RFC Technical Query
                  </option>
                  <option value="api_integration">
                    API Design / Integration Partnership
                  </option>
                  <option value="mentorship">
                    Mentorship / Technical Guidance
                  </option>
                  <option value="speaking">
                    Speaking / Podcast / Webinar Invite
                  </option>
                  <option value="open_source">Open-Source Collaboration</option>
                  <option value="general">General Inquiry</option>
                </select>
              </div>
              <div className="space-y-1">
                <label
                  className="font-code-md text-label-sm text-on-surface-variant flex items-center gap-1"
                  htmlFor="caller-message"
                >
                  <span className="text-primary">&gt;</span> request_body
                </label>
                <textarea
                  className="w-full bg-surface-container-lowest border border-outline-variant/40 rounded px-3 py-2 text-on-surface font-code-md text-code-md focus:border-secondary focus:ring-1 focus:ring-secondary outline-none transition-colors"
                  id="caller-message"
                  name="message"
                  placeholder="Detail your system requirements, position parameters, or technical inquiry..."
                  required
                  rows={4}
                ></textarea>
              </div>
              {/* Interactive Response Console Drawer */}
              {consoleOutput && (
                <div
                  className="p-3 rounded bg-surface-container-lowest border border-primary/30 font-code-md text-label-sm space-y-1 transition-all"
                  id="rpc-console-output"
                >
                  <div
                    className={`flex items-center justify-between ${
                      consoleOutput.ok ? "text-primary" : "text-error"
                    }`}
                  >
                    <span>{consoleOutput.statusLabel}</span>
                    <span>Round-trip: {consoleOutput.roundTripMs}ms</span>
                  </div>
                  <div className="text-on-surface-variant">
                    {consoleOutput.message}
                  </div>
                </div>
              )}
              <div className="flex items-center justify-between pt-2">
                <span className="font-code-md text-label-sm text-on-surface-variant">
                  Response SLA: &lt; 12 Hours
                </span>
                <button
                  className={`px-6 py-2.5 rounded ${buttonBgClass} text-on-primary font-label-md text-label-md font-semibold hover:bg-primary-fixed-dim transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(78,222,163,0.2)] active:scale-95 cursor-pointer ${
                    status === "submitting" || status === "success"
                      ? "opacity-80"
                      : ""
                  }`}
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
