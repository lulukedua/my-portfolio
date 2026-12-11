import OverviewSection from "@/components/overview/OverviewSection";
import { NAV_ITEMS } from "@/data/navigation";

export default function Home() {
  const remainingSections = NAV_ITEMS.filter((item) => item.id !== "home");

  return (
    <main className="min-h-screen text-[#1E1B38]">
      <OverviewSection />

      {remainingSections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center border-t border-[#1E1B38]/10 px-6 md:pl-28"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-[#64748B]">
            #{section.id}
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            {section.label}
          </h2>
        </section>
      ))}
    </main>
  );
}