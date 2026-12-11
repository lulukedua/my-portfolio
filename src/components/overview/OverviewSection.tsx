"use client";

import { OVERVIEW_DATA } from "@/data/overview";
import { OverviewContent } from "@/types/overview";
import { DraggableTechDock } from "./DraggableTechDock";
import { ElasticLanyard } from "./ElasticLanyard";
import { OvalNameBadge } from "./OvalNameBadge";

interface OverviewSectionProps {
  data?: OverviewContent;
}

export default function OverviewSection({
  data = OVERVIEW_DATA,
}: OverviewSectionProps) {
  return (
    <section
      id={data.sectionId}
      className="relative mx-auto flex min-h-screen max-w-6xl items-start px-6 pb-16 pt-0 md:pl-28 md:pr-10"
    >
      <div className="grid w-full grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Kolom Kiri — Oval Badge (sedikit overlap) → Headline → Draggable Tech */}
        <div className="relative z-30 flex flex-col justify-center pt-14 sm:pt-20 lg:col-span-7 lg:min-h-screen lg:py-0">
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
        </div>

        {/* Kolom Kanan — Murni public/wlanyard.svg menempel di tepi atas */}
        <div className="relative z-20 flex justify-center lg:col-span-5">
          <ElasticLanyard config={data.lanyard} />
        </div>
      </div>
    </section>
  );
}