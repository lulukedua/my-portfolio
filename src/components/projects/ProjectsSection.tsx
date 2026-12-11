"use client";

import { PROJECTS_DATA } from "@/data/projects";
import { ProjectsSectionContent } from "@/types/projects";
import { InteractiveProjectMap } from "./InteractiveProjectMap";
import { RecentExperienceBlock } from "./RecentExperienceBlock";

interface ProjectsSectionProps {
  data?: ProjectsSectionContent;
}

export default function ProjectsSection({
  data = PROJECTS_DATA,
}: ProjectsSectionProps) {
  return (
    <section
      id={data.sectionId}
      className="relative w-full border-t border-[#1E1B38]/12 py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10 md:pl-28 md:pr-12">
        {/* Bagian 1: Recent Experience (PT KAI + 3 UMY Cards + SEE ALL 11 Matkul Asdos) */}
        <RecentExperienceBlock data={data.experience} />

        {/* Pembatas Visual */}
        <div className="my-20 h-[2px] w-full bg-[#1E1B38]/12 sm:my-24" />

        {/* Bagian 2: Selected Projects (Interactive Street Map + Side Detail Drawer) */}
        <InteractiveProjectMap data={data.mapShowcase} />
      </div>
    </section>
  );
}