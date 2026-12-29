"use client";

import {
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
  Wrench,
} from "lucide-react";
import { TECH_STACK_GROUPS } from "@/data/portfolio";

const GROUP_ICONS: Record<string, typeof Code2> = {
  code: Code2,
  token: Layers,
  memory: Cpu,
  database: Database,
  cloud_queue: Cloud,
  build: Wrench,
};

export function TechStackSection() {
  return (
    <section className="space-y-8" id="tech-stack">
      <div className="space-y-2 border-b border-white/12 pb-6">
        <div className="font-code-md text-[11px] uppercase tracking-[0.16em] text-neutral-400">
          05 / Jupiter · Technical Skills
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-white leading-tight">
          Technical Stack Matrix
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {TECH_STACK_GROUPS.map((group) => {
          const IconComp = GROUP_ICONS[group.icon] ?? Code2;
          return (
          <div key={group.title} className="space-y-3">
            <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
              <div className="flex items-center gap-2 font-code-md text-[11px] uppercase tracking-wider text-white">
                <IconComp className="w-4 h-4 text-neutral-400" />
                <span>{group.title}</span>
              </div>
              <span className="font-code-md text-[10px] text-neutral-500">
                {group.index}
              </span>
            </div>

            <ul className="divide-y divide-white/10">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="py-2.5 flex items-baseline justify-between gap-4 text-sm"
                >
                  <span className="text-neutral-200">{item.name}</span>
                  <span className="font-code-md text-[10px] uppercase tracking-wider text-neutral-500 shrink-0">
                    {item.note}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          );
        })}
      </div>
    </section>
  );
}
