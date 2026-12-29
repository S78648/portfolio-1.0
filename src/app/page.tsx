import { SceneHost } from "@/components/three/SceneHost";
import { MotionController } from "@/components/MotionController";
import { CustomCursor } from "@/components/CustomCursor";
import { Header } from "@/components/Header";
import { ChapterStage } from "@/components/ChapterStage";
import { OrbitalNavDial } from "@/components/OrbitalNavDial";

export default function HomePage() {
  return (
    <>
      <SceneHost />
      <div aria-hidden="true" className="scene-vignette" />
      <div aria-hidden="true" className="film-grain" />
      <CustomCursor />
      <MotionController />
      <Header />
      <ChapterStage />
      <OrbitalNavDial />
    </>
  );
}
