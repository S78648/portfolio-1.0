"use client";

import dynamic from "next/dynamic";

const SolarSystemCanvas = dynamic(
  () => import("@/components/three/SolarSystemCanvas"),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,rgba(255,185,95,0.18),transparent_32%),radial-gradient(circle_at_22%_28%,rgba(76,215,246,0.08),transparent_45%),#02040a]"
      />
    ),
  }
);

export function SceneHost() {
  return <SolarSystemCanvas />;
}
