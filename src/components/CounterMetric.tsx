"use client";

import { useEffect, useState } from "react";

interface CounterMetricProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function CounterMetric({
  value,
  prefix = "",
  suffix = "",
  className = "",
}: CounterMetricProps) {
  const [display, setDisplay] = useState(`${prefix}${value}${suffix}`);

  useEffect(() => {
    let current = 0;
    const step = value / 20;

    const interval = window.setInterval(() => {
      current += step;

      if (current >= value) {
        setDisplay(`${prefix}${value}${suffix}`);
        window.clearInterval(interval);
      } else {
        setDisplay(`${prefix}${current.toFixed(1).replace(".0", "")}${suffix}`);
      }
    }, 40);

    return () => window.clearInterval(interval);
  }, [value, prefix, suffix]);

  return <div className={className}>{display}</div>;
}
