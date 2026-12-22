"use client";

import { useState } from "react";
import { useProjectMap } from "@/hooks/useProjectMap";
import { AccentTone } from "@/types/about";
import {
  ProjectDrawerTab,
  ProjectMapPin,
  ProjectsSectionContent,
} from "@/types/projects";

interface InteractiveProjectMapProps {
  data: ProjectsSectionContent["mapShowcase"];
}

const PIN_BG_MAP: Record<AccentTone, string> = {
  green: "bg-[#5DE101]",
  blue: "bg-[#6CAAFF]",
  pink: "bg-[#FF5DFF]",
  yellow: "bg-[#F6FF02]",
  purple: "bg-[#AC86FF]",
};

const GRADIENT_BG_MAP: Record<AccentTone, string> = {
  green: "from-[#5DE101] via-[#B4F884] to-[#FFFFFF]",
  blue: "from-[#6CAAFF] via-[#B6D7FF] to-[#FFFFFF]",
  pink: "from-[#FF5DFF] via-[#FFB5FF] to-[#FFFFFF]",
  yellow: "from-[#F6FF02] via-[#FAFF8F] to-[#FFFFFF]",
  purple: "from-[#AC86FF] via-[#D7C4FF] to-[#FFFFFF]",
};

function ProjectPinBadge({
  project,
  isSelected,
}: {
  project: ProjectMapPin;
  isSelected: boolean;
}) {
  const [logoFailed, setLogoFailed] = useState(false);
  const showLogo = Boolean(project.logo) && !logoFailed;

  return (
    <span
      className={`flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#1E1B38] shadow-[2px_3px_0px_#1E1B38] ${
        showLogo
          ? "bg-white p-1.5"
          : `${PIN_BG_MAP[project.accent]} font-mono text-xs font-extrabold text-[#1E1B38]`
      } ${isSelected ? "ring-4 ring-[#1E1B38]/20" : ""}`}
    >
      {showLogo ? (
        <img
          src={project.logo}
          alt={`Logo ${project.title}`}
          draggable={false}
          onError={() => setLogoFailed(true)}
          className="h-full w-full object-contain select-none"
        />
      ) : (
        project.badgeText
      )}
    </span>
  );
}

function SidebarProjectIcon({ project }: { project: ProjectMapPin }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const showLogo = Boolean(project.logo) && !logoFailed;

  if (showLogo) {
    return (
      <span className="flex h-5 w-5 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#1E1B38] bg-white p-0.5">
        <img
          src={project.logo}
          alt=""
          draggable={false}
          onError={() => setLogoFailed(true)}
          className="h-full w-full object-contain select-none"
        />
      </span>
    );
  }

  return (
    <span
      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#1E1B38] ${PIN_BG_MAP[project.accent]} font-mono text-[8px] font-extrabold text-[#1E1B38]`}
    >
      {project.badgeText}
    </span>
  );
}

function ProjectPreviewGallery({ project }: { project: ProjectMapPin }) {
  const [failedMap, setFailedMap] = useState<Record<number, boolean>>({});

  return (
    <div className="grid grid-cols-2 gap-3 pt-1">
      {project.previewImages.map((src, idx) => (
        <div
          key={src}
          className={`relative aspect-[4/3] overflow-hidden rounded-[18px] border-2 border-[#1E1B38] bg-gradient-to-br ${GRADIENT_BG_MAP[project.accent]} shadow-[3px_4px_0px_#1E1B38] transition-transform hover:scale-[1.02] ${
            idx === 0 ? "-rotate-1" : "rotate-1"
          }`}
        >
          {!failedMap[idx] ? (
            <img
              src={src}
              alt={`${project.title} preview ${idx + 1}`}
              draggable={false}
              onError={() => setFailedMap((prev) => ({ ...prev, [idx]: true }))}
              className="h-full w-full object-cover select-none"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-3 text-center">
              <span className="rounded-full border border-[#1E1B38] bg-white/90 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#1E1B38]">
                {project.badgeText} · 0{idx + 1}
              </span>
              <p className="mt-1.5 font-serif text-sm font-bold italic text-[#1E1B38]">
                {project.title}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function InteractiveProjectMap({ data }: InteractiveProjectMapProps) {
  const [privateRepoProject, setPrivateRepoProject] =
    useState<ProjectMapPin | null>(null);

  const {
    viewportRef,
    canvasRef,
    selectedProject,
    activeTab,
    setActiveTab,
    zoomLevel,
    isDragging,
    cameraTransform,
    selectProject,
    closeDrawer,
    goNextStop,
    goPreviousStop,
    zoomIn,
    zoomOut,
    resetCamera,
    mapDragHandlers,
  } = useProjectMap(data.projects);

  const routePathD = data.projects
    .map((pin, idx) => `${idx === 0 ? "M" : "L"} ${pin.mapX} ${pin.mapY}`)
    .join(" ");

  const tabs: { id: ProjectDrawerTab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "stack", label: "Tech Stack" },
    { id: "highlights", label: "Highlights" },
  ];

  return (
    <div className="w-full">
      {/* Header Sub-Section Selected Projects */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
        <div>
          <div className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-[#1E1B38] bg-[#5DE101] px-4 py-1 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#1E1B38] shadow-[3px_4px_0px_#1E1B38]">
            <span>✦</span>
            <span>{data.badgeLabel}</span>
          </div>

          <h2 className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-[#1E1B38] sm:text-5xl">
            {data.headlinePrimary}{" "}
            <span className="font-serif font-bold italic tracking-normal">
              {data.headlineItalic}
            </span>
          </h2>
        </div>

        <p className="font-mono text-xs font-semibold text-[#1E1B38]/75">
          {data.projects.length} interactive pins · Drag map to pan or click any
          pin
        </p>
      </div>

      {/* Mobile Project Selector — Scroll Horizontal (Hanya tampil di HP/Tablet) */}
      <div className="mb-3 flex gap-2 overflow-x-auto pb-2 lg:hidden">
        {data.projects.map((project) => {
          const active = selectedProject?.id === project.id;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => selectProject(project.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-[#1E1B38] px-3 py-1.5 text-xs font-bold shadow-[2px_2px_0px_#1E1B38] transition-colors ${
                active
                  ? "bg-[#1E1B38] text-white"
                  : "bg-white text-[#1E1B38]"
              }`}
            >
              <SidebarProjectIcon project={project} />
              <span>{project.title}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Draggable Map Stage */}
      <div
        ref={viewportRef}
        {...mapDragHandlers}
        style={{ touchAction: "none" }}
        className={`relative h-[500px] w-full overflow-hidden rounded-[28px] border-[3px] border-[#1E1B38] bg-[#FAF6F0] shadow-[6px_8px_0px_#1E1B38] select-none sm:h-[620px] sm:rounded-[34px] sm:shadow-[8px_10px_0px_#1E1B38] lg:h-[720px] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Camera Viewport */}
        <div
          ref={canvasRef}
          style={{
            transform: cameraTransform,
            transformOrigin: "50% 50%",
            willChange: "transform",
          }}
          className={`relative h-full w-full ${
            isDragging
              ? "transition-none"
              : "transition-transform duration-500 ease-out"
          }`}
        >
          {/* Background Pastel Street Map SVG */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="mapPastelBase"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#FDF9F3" />
                <stop offset="50%" stopColor="#F5F8FF" />
                <stop offset="100%" stopColor="#FCEFF7" />
              </linearGradient>
            </defs>

            <rect width="100" height="100" fill="url(#mapPastelBase)" />

            <polygon
              points="28,14 48,12 50,34 30,36"
              fill="#E5F7DC"
              opacity="0.7"
            />
            <polygon
              points="64,14 92,16 94,40 66,36"
              fill="#E4F0FF"
              opacity="0.75"
            />
            <polygon
              points="46,54 88,56 86,86 44,82"
              fill="#FCE6F5"
              opacity="0.65"
            />
            <polygon
              points="26,44 45,42 44,74 28,72"
              fill="#FFF9D6"
              opacity="0.75"
            />

            <g
              stroke="#FFFFFF"
              strokeWidth="1.4"
              fill="none"
              strokeLinecap="round"
            >
              <path d="M 0 22 L 100 32" />
              <path d="M 0 46 L 100 42" />
              <path d="M 0 68 L 100 64" />
              <path d="M 0 84 L 100 80" />
              <path d="M 35 0 L 38 100" />
              <path d="M 58 0 L 54 100" />
              <path d="M 80 0 L 82 100" />
              <path d="M 24 12 L 94 90" />
              <path d="M 92 10 L 28 92" />
            </g>

            <g
              stroke="#E2D9CE"
              strokeWidth="0.22"
              fill="none"
              strokeDasharray="1 0.8"
            >
              <path d="M 0 22 L 100 32" />
              <path d="M 0 68 L 100 64" />
              <path d="M 35 0 L 38 100" />
              <path d="M 80 0 L 82 100" />
            </g>

            <path
              d={routePathD}
              fill="none"
              stroke="#3B49DF"
              strokeWidth="0.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.8"
            />
          </svg>

          <span className="pointer-events-none absolute left-[41%] top-[12%] -rotate-6 font-mono text-[10px] font-bold tracking-widest text-[#1E1B38]/35">
            YOGYAKARTA TECH CORRIDOR
          </span>
          <span className="pointer-events-none absolute bottom-[10%] right-[12%] -rotate-3 font-mono text-[10px] font-bold tracking-widest text-[#1E1B38]/35">
            BUILDERS DISTRICT 2026
          </span>

          {/* Marker / Pinpoint Project dengan Logo */}
          {data.projects.map((project) => {
            const isSelected = selectedProject?.id === project.id;

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => selectProject(project.id)}
                style={{
                  left: `${project.mapX}%`,
                  top: `${project.mapY}%`,
                }}
                aria-label={`Inspect project ${project.title}`}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-200 ${
                  isSelected ? "z-30 scale-110" : "z-20 hover:scale-105"
                }`}
              >
                <div className="flex items-center gap-2">
                  <ProjectPinBadge project={project} isSelected={isSelected} />

                  {/* Label hanya tampil di tablet/desktop biar tidak saling tabrak di mobile */}
                  <span
                    className={`hidden whitespace-nowrap rounded-full border-[1.5px] border-[#1E1B38] px-3 py-1 text-xs font-extrabold tracking-tight shadow-[2px_3px_0px_#1E1B38] transition-colors md:inline-block ${
                      isSelected
                        ? "bg-[#1E1B38] text-white"
                        : "bg-white/95 text-[#1E1B38] group-hover:bg-[#F6FF02]"
                    }`}
                  >
                    {project.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Floating Top Pill Bar */}
        <div className="pointer-events-none absolute left-1/2 top-5 z-30 hidden -translate-x-1/2 xl:flex">
          <div className="flex items-center gap-3 rounded-full border-2 border-[#1E1B38] bg-white/95 px-5 py-2 shadow-[4px_5px_0px_#1E1B38] backdrop-blur-sm">
            <span className="text-base text-[#5DE101]">✳</span>
            <span className="text-sm font-bold text-[#1E1B38]">
              {selectedProject
                ? `Exploring: ${selectedProject.title}`
                : data.searchPillText}
            </span>
            <span className="rounded-full border border-[#1E1B38] bg-[#FF5DFF]/30 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#1E1B38]">
              DRAG & ZOOM
            </span>
          </div>
        </div>

        {/* Left Floating Sidebar Window + Slide-Out Project Drawer */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 top-3 z-40 flex items-stretch gap-3 sm:inset-x-auto sm:bottom-4 sm:left-4 sm:top-4 sm:max-w-[calc(100%-2rem)]">
          {/* Window 1: Daftar Project (Desktop Only) */}
          <aside className="pointer-events-auto hidden w-[235px] shrink-0 flex-col overflow-hidden rounded-[24px] border-[2.5px] border-[#1E1B38] bg-white/95 shadow-[5px_6px_0px_#1E1B38] backdrop-blur-md lg:flex">
            <div className="flex items-center justify-between border-b-2 border-[#1E1B38]/12 px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full border border-[#1E1B38] bg-[#FF5F57]" />
                <span className="h-3 w-3 rounded-full border border-[#1E1B38] bg-[#FEBC2E]" />
                <span className="h-3 w-3 rounded-full border border-[#1E1B38] bg-[#28C840]" />
              </div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1E1B38]/70">
                {data.windowTitle}
              </span>
            </div>

            <div className="flex-1 space-y-1 overflow-y-auto p-2.5">
              {data.projects.map((project) => {
                const active = selectedProject?.id === project.id;
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => selectProject(project.id)}
                    className={`flex w-full items-center gap-2.5 rounded-2xl px-3 py-2 text-left text-xs font-bold transition-all ${
                      active
                        ? "border-[1.5px] border-[#1E1B38] bg-[#6CAAFF]/30 text-[#1E1B38] shadow-[2px_2px_0px_#1E1B38]"
                        : "text-[#1E1B38]/80 hover:bg-[#EDF5FF]"
                    }`}
                  >
                    <SidebarProjectIcon project={project} />
                    <span className="truncate">{project.title}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Window 2: Slide-Out Detail Card Saat Pin / Project Diklik */}
          {selectedProject && (
            <div className="pointer-events-auto flex w-full flex-col overflow-hidden rounded-[22px] border-[2.5px] border-[#1E1B38] bg-white shadow-[5px_6px_0px_#1E1B38] sm:w-[390px] sm:rounded-[26px] sm:shadow-[6px_8px_0px_#1E1B38]">
              {/* Top Header Bar */}
              <div
                className={`border-b-2 border-[#1E1B38] bg-gradient-to-r ${GRADIENT_BG_MAP[selectedProject.accent]} p-4 sm:p-5`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-block rounded-full border border-[#1E1B38] bg-white/95 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1E1B38]">
                        {selectedProject.category} · {selectedProject.period}
                      </span>

                      {selectedProject.statusBadge && (
                        <span className="inline-block rounded-full border border-[#1E1B38] bg-[#F6FF02] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1E1B38]">
                          {selectedProject.statusBadge}
                        </span>
                      )}
                    </div>

                    <div className="mt-2.5 flex items-center gap-2.5">
                      <ProjectPinBadge
                        project={selectedProject}
                        isSelected={false}
                      />
                      <div>
                        <h3 className="text-xl font-extrabold leading-tight tracking-tight text-[#1E1B38] sm:text-2xl">
                          {selectedProject.title}
                        </h3>
                        <p className="text-xs font-semibold text-[#1E1B38]/80">
                          {selectedProject.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={closeDrawer}
                    aria-label="Tutup detail project"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[#1E1B38] bg-white font-mono text-xs font-bold text-[#1E1B38] shadow-[2px_2px_0px_#1E1B38] hover:bg-[#F6FF02]"
                  >
                    ✕
                  </button>
                </div>

                <div className="mt-3.5 flex flex-wrap items-center gap-2 sm:mt-4">
                  <button
                    type="button"
                    onClick={goPreviousStop}
                    className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-[#1E1B38] bg-white px-3 py-1 font-mono text-[11px] font-bold text-[#1E1B38] hover:bg-[#EDF5FF]"
                  >
                    <span>←</span>
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    onClick={goNextStop}
                    className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#1E1B38] bg-[#5DE101] px-3.5 py-1 font-mono text-[11px] font-bold text-[#1E1B38] shadow-[2px_2px_0px_#1E1B38] transition-transform hover:-translate-y-0.5"
                  >
                    <span>Next Stop</span>
                    <span>→</span>
                  </button>

                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-[#1E1B38] bg-[#F6FF02] px-3 py-1 font-mono text-[11px] font-bold text-[#1E1B38] shadow-[2px_2px_0px_#1E1B38] hover:underline"
                    >
                      <span>Live ↗</span>
                    </a>
                  )}

                  {selectedProject.githubUrl ? (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-[#1E1B38] bg-[#1E1B38] px-3 py-1 font-mono text-[11px] font-bold text-white shadow-[2px_2px_0px_#1E1B38] transition-colors hover:bg-[#3B3663]"
                    >
                      <span>GitHub ↗</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPrivateRepoProject(selectedProject)}
                      className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[#1E1B38] bg-[#EDF5FF] px-3 py-1 font-mono text-[11px] font-bold text-[#1E1B38] shadow-[2px_2px_0px_#1E1B38] transition-colors hover:bg-[#F9D0CE]"
                    >
                      <span>🔒</span>
                      <span>GitHub</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Body Drawer Scrollable */}
              <div className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
                <ProjectPreviewGallery project={selectedProject} />

                {/* Tabs (Overview / Tech Stack / Highlights) */}
                <div className="flex items-center gap-1.5 border-b-2 border-[#1E1B38]/10 pb-2.5">
                  {tabs.map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold transition-colors ${
                          active
                            ? "border border-[#1E1B38] bg-[#1E1B38] text-white"
                            : "text-[#1E1B38]/70 hover:bg-[#EDF5FF] hover:text-[#1E1B38]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Tab Content */}
                {activeTab === "overview" && (
                  <div className="space-y-3.5">
                    <p className="text-sm leading-relaxed text-[#1E1B38]/85">
                      {selectedProject.summary}
                    </p>

                    <div className="rounded-2xl rounded-tl-sm border-2 border-[#1E1B38] bg-[#B7F97E] p-3.5 shadow-[3px_3px_0px_#1E1B38]">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1E1B38]/70">
                        BUILDER NOTE
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#1E1B38]">
                        “{selectedProject.bubbleNote}”
                      </p>
                    </div>

                    <div className="space-y-2 rounded-2xl border border-[#1E1B38]/15 bg-[#F8FAFC] p-3.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[#1E1B38]/60">
                          ROLE
                        </span>
                        <span className="font-bold text-[#1E1B38]">
                          {selectedProject.role}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[#1E1B38]/60">
                          YEAR
                        </span>
                        <span className="font-bold text-[#1E1B38]">
                          {selectedProject.period}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "stack" && (
                  <div className="space-y-3">
                    <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#1E1B38]/70">
                      TECHNOLOGIES & ARCHITECTURE
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border-[1.5px] border-[#1E1B38] bg-[#EDF5FF] px-3 py-1 font-mono text-xs font-bold text-[#1E1B38]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "highlights" && (
                  <ul className="space-y-2.5">
                    {selectedProject.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 rounded-2xl border border-[#1E1B38]/15 bg-[#F8FAFC] p-3 text-xs leading-relaxed text-[#1E1B38]/90"
                      >
                        <span className="mt-0.5 font-bold text-[#5DE101]">
                          ✦
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Kontrol Zoom & Reset Peta di Sudut Kanan Bawah */}
        <div className="absolute bottom-4 right-4 z-30 flex flex-col gap-2 sm:bottom-5 sm:right-5">
          <button
            type="button"
            onClick={resetCamera}
            aria-label="Reset posisi peta"
            title="Reset Map"
            className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-[#1E1B38] bg-white font-mono text-sm font-bold text-[#1E1B38] shadow-[3px_4px_0px_#1E1B38] hover:bg-[#F6FF02]"
          >
            ⌖
          </button>

          <div className="flex flex-col overflow-hidden rounded-2xl border-2 border-[#1E1B38] bg-white shadow-[3px_4px_0px_#1E1B38]">
            <button
              type="button"
              onClick={zoomIn}
              disabled={zoomLevel >= 2.1}
              aria-label="Perbesar peta"
              className="flex h-10 w-10 items-center justify-center border-b border-[#1E1B38]/15 font-mono text-base font-bold text-[#1E1B38] hover:bg-[#EDF5FF] disabled:opacity-40"
            >
              +
            </button>
            <button
              type="button"
              onClick={zoomOut}
              disabled={zoomLevel <= 1}
              aria-label="Perkecil peta"
              className="flex h-10 w-10 items-center justify-center font-mono text-base font-bold text-[#1E1B38] hover:bg-[#EDF5FF] disabled:opacity-40"
            >
              −
            </button>
          </div>
        </div>
      </div>

      {/* Pop-up / Modal untuk Private Repository */}
      {privateRepoProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B38]/40 p-4 backdrop-blur-[2px]"
          onClick={() => setPrivateRepoProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="private-repo-title"
        >
          <div
            className="relative w-full max-w-md rounded-[28px] border-[3px] border-[#1E1B38] bg-gradient-to-br from-white via-[#FDECEF] to-[#F9D0CE] p-6 shadow-[8px_10px_0px_#1E1B38] sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Modal */}
            <div className="flex items-start justify-between gap-4">
              <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#1E1B38] bg-white px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#1E1B38] shadow-[2px_2px_0px_#1E1B38]">
                <span>🔒</span>
                <span>PRIVATE REPOSITORY</span>
              </div>

              <button
                type="button"
                onClick={() => setPrivateRepoProject(null)}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1E1B38] bg-white font-mono text-xs font-bold text-[#1E1B38] transition-colors hover:bg-[#F6FF02]"
              >
                ✕
              </button>
            </div>

            {/* Konten */}
            <h3
              id="private-repo-title"
              className="mt-4 text-2xl font-extrabold tracking-tight text-[#1E1B38]"
            >
              {privateRepoProject.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-[#1E1B38]/85">
              Source code untuk project ini bersifat{" "}
              <span className="font-bold">private</span> (misalnya karena
              terkait proyek internal, klien, atau pengembangan skripsi yang
              masih berlangsung).
            </p>

            <p className="mt-2 text-xs leading-relaxed text-[#1E1B38]/70">
              Tertarik melihat arsitektur atau walkthrough kodenya? Kamu bisa
              langsung hubungi aku lewat email untuk diskusi teknis lebih
              lanjut.
            </p>

            {/* Aksi */}
            <div className="mt-6">
              <a
                href={`mailto:lululuthfiah54@gmail.com?subject=${encodeURIComponent(
                  `Code Walkthrough Request — ${privateRepoProject.title}`
                )}`}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#1E1B38] bg-[#1E1B38] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[3px_4px_0px_#1E1B38] transition-transform hover:-translate-y-0.5"
              >
                <span>Request Walkthrough</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}