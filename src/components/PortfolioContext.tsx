"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface TelemetryState {
  redisLatency: string;
  hikariPool: string;
  p99: string;
}

interface PortfolioContextValue {
  showToast: (msg: string) => void;
  copyToClipboard: (text: string, customMessage?: string) => void;
  telemetry: TelemetryState;
  triggerMetricsInspector: () => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [toastMsg, setToastMsg] = useState("Copied to clipboard!");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const [telemetry, setTelemetry] = useState<TelemetryState>({
    redisLatency: "Latency: 1.2ms",
    hikariPool: "Pool: 20/20 active",
    p99: "Avg P99: 18ms",
  });

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);

    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }

    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
      toastTimerRef.current = null;
    }, 2500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const fallbackCopy = useCallback(
    (text: string, customMessage?: string) => {
      const tempInput = document.createElement("input");
      tempInput.type = "text";
      tempInput.value = text;
      tempInput.style.position = "fixed";
      tempInput.style.top = "-9999px";
      tempInput.style.left = "-9999px";

      document.body.appendChild(tempInput);
      tempInput.select();

      try {
        document.execCommand("copy");
      } catch {
        // Clipboard fallback failed silently
      }

      document.body.removeChild(tempInput);
      showToast(customMessage || "Copied to clipboard!");
    },
    [showToast]
  );

  const copyToClipboard = useCallback(
    (text: string, customMessage?: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => {
            showToast(customMessage || "Copied to clipboard!");
          })
          .catch(() => {
            fallbackCopy(text, customMessage);
          });
      } else {
        fallbackCopy(text, customMessage);
      }
    },
    [fallbackCopy, showToast]
  );

  const triggerMetricsInspector = useCallback(() => {
    setTelemetry({
      redisLatency: `Latency: ${(1.0 + Math.random() * 0.5).toFixed(1)}ms`,
      hikariPool: "Pool: 20/20 active",
      p99: `Avg P99: ${Math.floor(16 + Math.random() * 4)}ms`,
    });
    showToast("JVM Hikari & Redis cluster telemetry synced: 0 latency jitter");
  }, [showToast]);

  return (
    <PortfolioContext.Provider
      value={{ showToast, copyToClipboard, telemetry, triggerMetricsInspector }}
    >
      {/* Copy Feedback Tooltip Toast */}
      <div
        className={`fixed bottom-6 right-6 z-50 pointer-events-none flex items-center gap-2 px-3.5 py-2 rounded bg-surface-container-high border border-primary/40 shadow-xl text-primary font-code-md text-code-md ${
          toastVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-3"
        }`}
        id="copy-toast"
        role="status"
        aria-live="polite"
      >
        <span className="material-symbols-outlined text-sm">check_circle</span>
        <span id="copy-toast-msg">{toastMsg}</span>
      </div>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return ctx;
}
