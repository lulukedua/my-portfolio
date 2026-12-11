"use client";

import { ABOUT_DATA } from "@/data/about";
import { AboutContent } from "@/types/about";
import { StackedPhotoDeck } from "./StackedPhotoDeck";

interface AboutSectionProps {
  data?: AboutContent;
}

export default function AboutSection({
  data = ABOUT_DATA,
}: AboutSectionProps) {
  const pillColors = [
    "bg-[#6CAAFF]/25",
    "bg-[#5DE101]/25",
    "bg-[#AC86FF]/25",
    "bg-[#FF5DFF]/20",
  ];

  return (
    <section
      id={data.sectionId}
      className="relative flex min-h-screen w-full items-center border-t border-[#1E1B38]/12 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10 md:pl-28 md:pr-12">
        <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri — Stacked Polaroid Photo Deck */}
          <div className="min-w-0 lg:col-span-5">
            <StackedPhotoDeck photos={data.photos} />
          </div>

          {/* Kolom Kanan — Editorial Bio, Clean Education Card, & Responsive Specialty Pills */}
          <div className="flex min-w-0 flex-col space-y-6 lg:col-span-7">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-[#1E1B38] bg-[#F6FF02] px-4 py-1 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1E1B38] shadow-[3px_4px_0px_#1E1B38]">
              <span>✦</span>
              <span>{data.sectionLabel}</span>
            </div>

            <h2 className="text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#1E1B38] sm:text-5xl lg:text-[50px]">
              {data.headlinePrefix}{" "}
              <span className="font-serif font-bold italic tracking-normal">
                {data.headlineItalic}
              </span>{" "}
              {data.headlineSuffix}
            </h2>

            <div className="space-y-4 text-base leading-relaxed text-[#1E1B38]/85 sm:text-[17px]">
              {data.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Education Card dengan Logo UMY */}
            <div className="pt-1">
              <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#1E1B38]/70">
                EDUCATION
              </p>

              <div className="rounded-[24px] border-[2.5px] border-[#1E1B38] bg-white/95 p-5 shadow-[5px_6px_0px_#1E1B38]">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#1E1B38] bg-white p-1.5">
                      <img
                        src={data.education.logo}
                        alt={`${data.education.institution} logo`}
                        draggable={false}
                        className="h-full w-full object-contain select-none"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-extrabold text-[#1E1B38] sm:text-xl">
                        {data.education.degree}
                      </h3>
                      <p className="text-sm font-semibold text-[#1E1B38]/80">
                        {data.education.institution}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full border border-[#1E1B38] bg-[#EDF5FF] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#1E1B38]">
                    {data.education.status}
                  </span>
                </div>
              </div>
            </div>

            {/* 4 Specialty Pills — 1 baris saat layar normal/zoom out, otomatis 2 baris saat zoom in */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {data.corePillars.map((pillar, idx) => (
                <span
                  key={pillar}
                  className={`inline-flex items-center whitespace-nowrap rounded-full border-[1.5px] border-[#1E1B38] ${pillColors[idx % pillColors.length]} px-2.5 py-1 font-sans text-[11.5px] font-bold tracking-tight text-[#1E1B38]`}
                >
                  • {pillar}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}