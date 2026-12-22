import { AmbientScene } from "@/components/AmbientScene";
import { MotionController } from "@/components/MotionController";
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
      <AmbientScene />
      <MotionController />
      <Header />
      <main className="relative z-10 max-w-[1360px] mx-auto px-4 md:px-space-xl space-y-24 py-12">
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
