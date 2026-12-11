"use client";

import { EXPERIENCE_DATA } from "@/data/experience";
import { ExperienceContent } from "@/types/experience";
import { ExperienceDeckCard } from "./ExperienceDeckCard";

interface ExperienceSectionProps {
  data?: ExperienceContent;
}

export default function ExperienceSection({
  data = EXPERIENCE_DATA,
}: ExperienceSectionProps) {
  return (
    <section
      id={data.sectionId}
      className="relative flex min-h-screen w-full items-center border-t border-[#1E1B38]/12 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10 md:pl-28 md:pr-12">
        <div className="grid w-full grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri — Sticky Editorial Title */}
          <div className="flex flex-col space-y-4 lg:sticky lg:top-28 lg:col-span-4">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-[#1E1B38] bg-[#AC86FF]/40 px-4 py-1 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1E1B38] shadow-[3px_4px_0px_#1E1B38]">
              <span>✦</span>
              <span>{data.label}</span>
            </div>

            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#1E1B38] sm:text-4xl lg:text-[42px]">
              {data.headlinePrimary}{" "}
              <span className="block font-serif font-bold italic tracking-normal">
                {data.headlineItalic}
              </span>
            </h2>

            <p className="text-sm leading-relaxed text-[#1E1B38]/80 sm:text-base">
              {data.description}
            </p>
          </div>

          {/* Kolom Kanan — Grid Kartu Experience */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {data.items.map((item) => (
              <ExperienceDeckCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}