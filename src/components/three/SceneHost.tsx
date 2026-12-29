"use client";

import dynamic from "next/dynamic";

const ExperienceCanvas = dynamic(
  () => import("@/components/three/ExperienceCanvas"),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_72%_32%,rgba(78,222,163,0.12),transparent_42%),radial-gradient(circle_at_24%_70%,rgba(76,215,246,0.08),transparent_48%)]"
      />
    ),
  }
);

export function SceneHost() {
  return <ExperienceCanvas />;
}
