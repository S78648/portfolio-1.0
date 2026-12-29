import { SceneHost } from "@/components/three/SceneHost";
import { MotionController } from "@/components/MotionController";
import { CustomCursor } from "@/components/CustomCursor";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { PhilosophySection } from "@/components/PhilosophySection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SystemDesignSection } from "@/components/SystemDesignSection";
import { TechStackSection } from "@/components/TechStackSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <SceneHost />
      <div aria-hidden="true" className="scene-vignette" />
      <div aria-hidden="true" className="film-grain" />
      <CustomCursor />
      <MotionController />
      <Header />
      <main className="relative z-10 w-full">
        <HeroSection />
        <PhilosophySection />
        <ExperienceSection />
        <ProjectsSection />
        <SystemDesignSection />
        <TechStackSection />
        <CredentialsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
