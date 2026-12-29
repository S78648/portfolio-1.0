import { SceneHost } from "@/components/three/SceneHost";
import { Header } from "@/components/Header";
import { SolarHud } from "@/components/SolarHud";
import { SolarPanel } from "@/components/SolarPanel";

export default function HomePage() {
  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden space-backdrop">
      <SceneHost />
      <Header />
      <SolarHud />
      <SolarPanel />
    </div>
  );
}
