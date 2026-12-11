"use client";

import Link from "next/link";
import { useState } from "react";
import { AccentTone } from "@/types/about";
import {
  ExperienceGalleryPhoto,
  ProjectsSectionContent,
} from "@/types/projects";

interface RecentExperienceBlockProps {
  data: ProjectsSectionContent["experience"];
}

const SOFT_GRADIENT_MAP: Record<AccentTone, string> = {
  blue: "from-[#6CAAFF]/35 via-[#C4E0FF]/55 to-white",
  green: "from-[#5DE101]/35 via-[#C7F9A3]/55 to-white",
  pink: "from-[#FF5DFF]/30 via-[#FFC4FF]/50 to-white",
  yellow: "from-[#F6FF02]/40 via-[#FCFFA6]/55 to-white",
  purple: "from-[#AC86FF]/35 via-[#DFD0FF]/55 to-white",
};

function ActivityPhotoTile({ photo }: { photo: ExperienceGalleryPhoto }) {
  const [currentSrc, setCurrentSrc] = useState(photo.src);
  const [imgFailed, setImgFailed] = useState(false);

  const handleImageError = () => {
    const spacedVariant = photo.src.replace(/\/image(\d+\.png)$/i, "/image $1");
    if (currentSrc !== spacedVariant) {
      setCurrentSrc(spacedVariant);
    } else {
      setImgFailed(true);
    }
  };

  return (
    <div
      className={`group relative aspect-[3/4.15] w-[112px] shrink-0 overflow-hidden rounded-[18px] border-2 border-[#1E1B38] bg-gradient-to-b sm:w-[122px] ${SOFT_GRADIENT_MAP[photo.accent]}`}
    >
      {!imgFailed ? (
        <img
          src={currentSrc}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={handleImageError}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 select-none"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center p-2">
          <span className="rounded-full border border-[#1E1B38] bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#1E1B38]">
            {photo.label}
          </span>
        </div>
      )}
    </div>
  );
}

export function RecentExperienceBlock({ data }: RecentExperienceBlockProps) {
  const marqueeItems = [...data.galleryPhotos, ...data.galleryPhotos];

  return (
    <div className="grid w-full grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
      {/* Kolom Kiri — Headline, Deskripsi, Moving Photo Strip, & Tombol SEE ALL */}
      <div className="flex min-w-0 flex-col space-y-6 lg:col-span-5">
        <div className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-[#1E1B38] bg-[#6CAAFF]/35 px-4 py-1 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1E1B38] shadow-[3px_4px_0px_#1E1B38]">
          <span>✦</span>
          <span>{data.badgeLabel}</span>
        </div>

        <h2 className="text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1E1B38] sm:text-5xl lg:text-[50px]">
          {data.headlinePrimary}{" "}
          <span className="block font-serif font-bold italic tracking-normal">
            {data.headlineItalic}
          </span>
        </h2>

        <p className="text-sm leading-relaxed text-[#1E1B38]/80 sm:text-base">
          {data.description}
        </p>

        {/* Moving Photo Strip (tanpa backdrop-blur agar GPU ringan saat marquee berjalan) */}
        <div className="w-full overflow-hidden rounded-[24px] border-2 border-[#1E1B38] bg-white/90 p-2.5 shadow-[4px_5px_0px_#1E1B38]">
          <div className="animate-experience-marquee gap-2.5">
            {marqueeItems.map((photo, idx) => (
              <ActivityPhotoTile
                key={`${photo.id}-${idx}`}
                photo={photo}
              />
            ))}
          </div>
        </div>

        {/* Tombol SEE ALL -> Masuk ke halaman /experience */}
        <div className="pt-1">
          <Link
            href={data.seeAllHref}
            className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#1E1B38] bg-[#F6FF02] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-[#1E1B38] shadow-[4px_5px_0px_#1E1B38] transition-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>SEE ALL</span>
            <span>→</span>
          </Link>
        </div>
      </div>

      {/* Kolom Kanan — Main Spotlight Card (PT KAI) + Practicum Teaching Assistant */}
      <div className="flex flex-col gap-5 lg:col-span-7">
        {/* Main Featured Card: PT KAI */}
        <article className="relative overflow-hidden rounded-[30px] border-[2.5px] border-[#1E1B38] bg-gradient-to-br from-[#0A275C] via-[#134396] to-[#1D5AC2] p-7 text-white shadow-[6px_8px_0px_#1E1B38] sm:p-8">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-[#F37021] via-[#FF8C3B] to-[#F37021]"
          />

          <div className="relative z-10 max-w-xl pt-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1E1B38] bg-[#F37021] px-3.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white shadow-[2px_2px_0px_#1E1B38]">
              <span>{data.featured.program}</span>
            </div>

            <h3 className="mt-3.5 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              {data.featured.role}
            </h3>

            <p className="mt-1.5 text-base font-bold text-[#FFB27D] sm:text-lg">
              {data.featured.company}
            </p>
            <p className="font-mono text-xs font-medium text-white/85">
              {data.featured.division}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-white/95">
              {data.featured.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-white/25 bg-white/15 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                {data.featured.period}
              </span>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-3 right-6 select-none font-sans text-6xl font-black italic tracking-tighter sm:text-7xl"
          >
            <span className="text-white/25">KA</span>
            <span className="text-[#F37021]/45">I</span>
          </div>
        </article>

        {/* Sub-Card: Practicum Teaching Assistant @ IT UMY */}
        {data.subCards.map((card) => (
          <Link
            key={card.id}
            href={card.href}
            className={`group flex flex-col justify-between gap-4 rounded-[26px] border-[2.5px] border-[#1E1B38] bg-gradient-to-r ${SOFT_GRADIENT_MAP[card.accent]} p-6 shadow-[4px_6px_0px_#1E1B38] transition-transform duration-200 hover:-translate-y-1 sm:flex-row sm:items-center`}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-[#1E1B38] bg-white p-1.5 shadow-[2px_3px_0px_#1E1B38]">
                <img
                  src={card.logo}
                  alt="Logo Universitas Muhammadiyah Yogyakarta"
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-contain select-none"
                />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-lg font-extrabold leading-snug text-[#1E1B38] sm:text-xl">
                    {card.role}
                  </h4>
                  <span className="rounded-full border border-[#1E1B38] bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#1E1B38]">
                    {card.period}
                  </span>
                </div>

                <p className="mt-0.5 font-mono text-xs font-semibold text-[#1E1B38]/75">
                  {card.organization}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#1E1B38]/85 sm:text-sm">
                  {card.highlight}
                </p>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border-2 border-[#1E1B38] bg-white px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#1E1B38] shadow-[2px_3px_0px_#1E1B38] transition-colors group-hover:bg-[#F6FF02] sm:self-center">
              <span>View 11 Courses</span>
              <span>→</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}