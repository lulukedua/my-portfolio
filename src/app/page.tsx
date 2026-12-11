import AboutSection from "@/components/about/AboutSection";
import OverviewSection from "@/components/overview/OverviewSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import { NAV_ITEMS } from "@/data/navigation";

export default function Home() {
  const remainingSections = NAV_ITEMS.filter(
    (item) =>
      item.id !== "home" && item.id !== "about" && item.id !== "projects"
  );

  return (
    <main className="min-h-screen w-full text-[#1E1B38]">
      <OverviewSection />
      <AboutSection />
      <ProjectsSection />

      {remainingSections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="min-h-screen w-full border-t border-[#1E1B38]/12 py-20"
        >
          <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10 md:pl-28 md:pr-12">
            <span className="font-mono text-xs uppercase tracking-widest text-[#1E1B38]/60">
              #{section.id}
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              {section.label}
            </h2>
          </div>
        </section>
      ))}
    </main>
  );
}