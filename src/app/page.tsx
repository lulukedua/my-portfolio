import AboutSection from "@/components/about/AboutSection";
import { ContactSection } from "@/components/contact/ContactSection";
import OverviewSection from "@/components/overview/OverviewSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import { CONTACT_DATA } from "@/data/contact";

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-clip text-[#1E1B38]">
      <OverviewSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection data={CONTACT_DATA} />
    </main>
  );
}