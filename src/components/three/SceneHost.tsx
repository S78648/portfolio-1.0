"use client";

import dynamic from "next/dynamic";

const SolarSystemCanvas = dynamic(
  () => import("@/components/three/SolarSystemCanvas"),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-black"
      />
    ),
  }
);

export function SceneHost() {
  return <SolarSystemCanvas />;
}
