import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { PhilosophySection } from "@/components/PhilosophySection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SystemDesignSection } from "@/components/SystemDesignSection";
import { TechStackSection } from "@/components/TechStackSection";
import { RfcsSection } from "@/components/RfcsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="max-w-[1360px] mx-auto px-4 md:px-space-xl space-y-24 py-12">
        <HeroSection />
        <PhilosophySection />
        <ExperienceSection />
        <ProjectsSection />
        <SystemDesignSection />
        <TechStackSection />
        <RfcsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
