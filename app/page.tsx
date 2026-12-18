import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ExpertiseSection } from "@/components/ExpertiseSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { EducationSection } from "@/components/EducationSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#030712] text-gray-100 overflow-x-hidden font-sans">
      <div className="fixed inset-0 bg-tech-grid pointer-events-none" aria-hidden="true" />
      <div
        className="fixed top-[-10%] left-[-10%] h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="fixed bottom-[10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-indigo-500/10 blur-[150px] pointer-events-none"
        aria-hidden="true"
      />

      <Navbar />

      <main>
        <HeroSection />
        <ExpertiseSection />
        <ExperienceSection />
        <EducationSection />
        <ProjectsSection />
      </main>

      <ContactSection />
    </div>
  );
}
