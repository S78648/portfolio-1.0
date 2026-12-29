"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePortfolio } from "@/components/PortfolioContext";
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
  const buttonLabel =
    status === "submitting"
      ? "Sending..."
      : status === "success"
        ? "Message Sent"
        : status === "error"
          ? "Retry Send"
          : "Send Message";

  return (
    <section className="space-y-8" id="contact">
      <div className="space-y-2 border-b border-white/12 pb-6">
        <div className="font-code-md text-[11px] uppercase tracking-[0.16em] text-neutral-400">
          07 / Neptune · Contact
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-white leading-tight">
          Let&apos;s Connect
        </h2>
        <p className="text-[15px] text-neutral-300 leading-relaxed">
          Open to Backend Engineer (Java &amp; Spring Boot) and Full-Stack AI
          Engineer roles. Reach out directly via email, LinkedIn, or the form.
        </p>
      </div>

      {/* Direct Channels */}
      <div className="divide-y divide-white/12 border-t border-b border-white/12 font-code-md text-xs">
        <div className="py-3.5 flex items-center justify-between gap-3">
          <a
            className="text-white hover:underline truncate"
            href={`mailto:${PROFILE.email}`}
          >
            {PROFILE.email}
          </a>
          <button
            className="text-[10px] text-neutral-300 hover:text-white uppercase tracking-wider cursor-pointer shrink-0"
            onClick={() => copyToClipboard(PROFILE.email, "Email copied!")}
            type="button"
          >
            COPY
          </button>
        </div>

        <div className="py-3.5 flex items-center justify-between gap-3">
          <a
            className="text-neutral-200 hover:text-white truncate"
            href={PROFILE.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            {PROFILE.githubLabel}
          </a>
          <button
            className="text-[10px] text-neutral-400 hover:text-white uppercase tracking-wider cursor-pointer shrink-0"
            onClick={() =>
              copyToClipboard(PROFILE.github, "GitHub URL copied!")
            }
            type="button"
          >
            COPY
          </button>
        </div>

        <a
          className="py-3.5 flex items-center justify-between gap-3 text-neutral-200 hover:text-white"
          href={PROFILE.linkedin}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="truncate">{PROFILE.linkedinLabel}</span>
          <span className="text-[10px] text-neutral-400 shrink-0">LINKEDIN ↗</span>
        </a>

        <a
          className="py-3.5 flex items-center justify-between gap-3 text-neutral-200 hover:text-white"
          href={PROFILE.hackerrank}
          rel="noopener noreferrer"
          target="_blank"
        >
          <span className="truncate">{PROFILE.hackerrankLabel}</span>
          <span className="text-[10px] text-neutral-400 shrink-0">GOLD ↗</span>
        </a>
      </div>

      {/* Monochrome Formspree Dispatch */}
      <form
        action={PROFILE.formspreeEndpoint}
        className="space-y-4 border border-white/15 bg-[#0a0a0a] p-5 md:p-6"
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
              className="font-code-md text-[10px] uppercase tracking-wider text-neutral-400"
              htmlFor="caller-identity"
            >
              Name
            </label>
            <input
              className="w-full bg-black border border-white/15 px-3 py-2 text-white font-code-md text-xs focus:border-white focus:ring-0 outline-none"
              id="caller-identity"
              name="caller_identity"
              placeholder="Your Name / Company"
              required
              type="text"
            />
          </div>
          <div className="space-y-1.5">
            <label
              className="font-code-md text-[10px] uppercase tracking-wider text-neutral-400"
              htmlFor="caller-email"
            >
              Email
            </label>
            <input
              className="w-full bg-black border border-white/15 px-3 py-2 text-white font-code-md text-xs focus:border-white focus:ring-0 outline-none"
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
            className="font-code-md text-[10px] uppercase tracking-wider text-neutral-400"
            htmlFor="payload-intent"
          >
            Inquiry Type
          </label>
          <select
            className="w-full bg-black border border-white/15 px-3 py-2 text-white font-code-md text-xs focus:border-white focus:ring-0 outline-none"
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
            <option value="contract">Contract / Freelance Opportunity</option>
            <option value="collaboration">
              Project / Technical Collaboration
            </option>
            <option value="general">General Inquiry</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            className="font-code-md text-[10px] uppercase tracking-wider text-neutral-400"
            htmlFor="caller-message"
          >
            Message
          </label>
          <textarea
            className="w-full bg-black border border-white/15 px-3 py-2 text-white font-code-md text-xs focus:border-white focus:ring-0 outline-none"
            id="caller-message"
            name="message"
            placeholder="Share role details, tech stack, or how we can work together..."
            required
            rows={4}
          />
        </div>

        {consoleOutput && (
          <div
            className="p-3 border border-white/25 bg-black font-code-md text-[11px] space-y-1"
            id="rpc-console-output"
          >
            <div className="flex items-center justify-between text-white">
              <span>{consoleOutput.statusLabel}</span>
              <span className="text-neutral-400">{consoleOutput.roundTripMs}ms</span>
            </div>
            <div className="text-neutral-400">{consoleOutput.message}</div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="font-code-md text-[10px] uppercase tracking-wider text-neutral-500">
            {PROFILE.location} · {PROFILE.timezone}
          </span>
          <button
            className="px-5 py-2.5 rounded-full bg-white text-black font-code-md text-[11px] font-semibold uppercase tracking-wider hover:bg-neutral-200 transition-colors cursor-pointer disabled:opacity-60"
            disabled={buttonDisabled}
            id="rpc-submit-btn"
            type="submit"
          >
            {buttonLabel}
          </button>
        </div>
      </form>
    </section>
  );
}
