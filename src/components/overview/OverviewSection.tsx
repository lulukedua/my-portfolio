"use client";

import { OVERVIEW_DATA } from "@/data/overview";
import { OverviewContent } from "@/types/overview";
import { DraggableTechDock } from "./DraggableTechDock";
import { ElasticLanyard } from "./ElasticLanyard";
import { OvalNameBadge } from "./OvalNameBadge";

interface OverviewSectionProps {
  data?: OverviewContent;
}

export const CV_URL = process.env.NEXT_PUBLIC_CV_URL

export default function OverviewSection({
  data = OVERVIEW_DATA,
}: OverviewSectionProps) {
  return (
    <section
      id={data.sectionId}
      className="relative mx-auto flex min-h-[100svh] w-full max-w-[1400px] items-center overflow-x-clip px-5 pb-16 pt-0 sm:px-10 md:pl-28 md:pr-12"
    >
      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Kolom Kiri — Oval Badge (sedikit overlap) → Headline → Draggable Tech → CTA CV */}
        <div className="relative z-30 flex flex-col justify-center pt-14 sm:pt-20 lg:col-span-7 lg:py-0">
          <div className="relative z-20 -mb-4 self-start sm:-mb-6">
            <OvalNameBadge name={data.badgeName} role={data.badgeRole} />
          </div>

          <h1 className="relative z-10 text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-[#1E1B38] sm:text-5xl lg:text-[58px]">
            {data.headlinePrimary}{" "}
            <span className="block font-serif font-bold italic tracking-normal text-[#1E1B38]">
              {data.headlineItalic}
            </span>
          </h1>

          <div className="mt-7 sm:mt-8">
            <DraggableTechDock stickers={data.techStickers} />
          </div>

          {/* Shortcut Tombol Download CV untuk HR */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#1E1B38] bg-[#F6FF02] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#1E1B38] shadow-[4px_5px_0px_#1E1B38] transition-transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
                />
              </svg>
              <span>Download CV</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1E1B38] bg-white px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#1E1B38] shadow-[4px_5px_0px_#1E1B38] transition-colors hover:bg-[#F9D0CE]"
            >
              <span>Contact</span>
              <span>↓</span>
            </a>
          </div>
        </div>

        {/* Kolom Kanan — Murni public/wlanyard.svg menempel di tepi atas */}
        <div className="relative z-20 flex justify-center lg:col-span-5">
          <ElasticLanyard config={data.lanyard} />
        </div>
      </div>
    </section>
  );
}