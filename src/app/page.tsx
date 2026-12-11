import { NAV_ITEMS } from "@/data/navigation";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#FAFBFD] text-zinc-900">
      {NAV_ITEMS.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center border-b border-zinc-200/60 px-6 md:pl-28"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-400">
            #{section.id}
          </span>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            {section.label}
          </h2>
        </section>
      ))}
    </main>
  );
}