import Link from "next/link";
import { PROJECTS_DATA } from "@/data/projects";

export const metadata = {
  title: "Experience — Lu'lu' Luthfiah",
  description:
    "Practicum Teaching Assistant experience across 11 undergraduate courses at Universitas Muhammadiyah Yogyakarta.",
};

export default function ExperiencePage() {
  const { experience } = PROJECTS_DATA;

  return (
    <main className="min-h-screen w-full py-16 text-[#1E1B38] sm:py-24">
      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10 md:pl-28 md:pr-12">
        {/* Top Bar: Back Button & Course Count Badge */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#1E1B38] bg-white px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-wider text-[#1E1B38] shadow-[3px_4px_0px_#1E1B38] transition-transform hover:-translate-y-0.5"
          >
            <span>←</span>
            <span>BACK</span>
          </Link>

          <span className="rounded-full border-2 border-[#1E1B38] bg-[#5DE101] px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#1E1B38] shadow-[2px_3px_0px_#1E1B38]">
            {experience.teachingAssistantCourses.length} LAB COURSES · UMY
          </span>
        </div>

        {/* Page Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#1E1B38] bg-[#F6FF02] px-4 py-1 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1E1B38] shadow-[3px_4px_0px_#1E1B38]">
            <span>✦</span>
            <span>{experience.allArchiveBadge}</span>
          </div>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1E1B38] sm:text-5xl lg:text-[56px]">
            {experience.allArchiveHeadlinePrimary}{" "}
            <span className="block font-serif font-bold italic tracking-normal">
              {experience.allArchiveHeadlineItalic}
            </span>
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#1E1B38]/80">
            {experience.allArchiveDescription}
          </p>
        </div>

        {/* Daftar 11 Mata Kuliah Asisten Praktikum UMY */}
        <div className="mt-10 divide-y-2 divide-[#1E1B38]/12 rounded-[30px] border-[2.5px] border-[#1E1B38] bg-white/95 shadow-[6px_8px_0px_#1E1B38]">
          {experience.teachingAssistantCourses.map((course) => (
            <article
              key={course.id}
              className="grid grid-cols-1 gap-5 p-6 transition-colors hover:bg-[#EDF5FF]/60 sm:p-7 lg:grid-cols-12 lg:items-start lg:gap-6"
            >
              {/* Kolom Kiri: Logo UMY + Nomor & Periode + Nama Matkul */}
              <div className="flex items-start gap-4 lg:col-span-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#1E1B38] bg-white p-1.5 shadow-[2px_3px_0px_#1E1B38]">
                  <img
                    src={course.logo}
                    alt="Logo Universitas Muhammadiyah Yogyakarta"
                    draggable={false}
                    className="h-full w-full object-contain select-none"
                  />
                </div>

                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1E1B38]/65">
                    {course.number} / {course.period}
                  </p>
                  <h2 className="mt-1 text-lg font-extrabold leading-snug text-[#1E1B38] sm:text-xl">
                    {course.courseTitle}
                  </h2>
                </div>
              </div>

              {/* Kolom Kanan: Departemen & Deskripsi Praktikum */}
              <div className="lg:col-span-7">
                <p className="font-serif text-base font-bold italic text-[#1E1B38]">
                  {course.department}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#1E1B38]/80 sm:text-[15px]">
                  {course.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}