"use client";

import { useState } from "react";
import { usePhotoDeck } from "@/hooks/usePhotoDeck";
import { AboutPhotoItem, AccentTone } from "@/types/about";

interface StackedPhotoDeckProps {
  photos: readonly AboutPhotoItem[];
}

const ACCENT_GRADIENT_MAP: Record<AccentTone, string> = {
  blue: "from-[#6CAAFF] via-[#B4D6FF] to-[#FFFFFF]",
  green: "from-[#5DE101] via-[#B3F784] to-[#FFFFFF]",
  pink: "from-[#FF5DFF] via-[#FFB3FF] to-[#FFFFFF]",
  yellow: "from-[#F6FF02] via-[#FAFF8C] to-[#FFFFFF]",
  purple: "from-[#AC86FF] via-[#D6C3FF] to-[#FFFFFF]",
};

function PolaroidFrame({ photo }: { photo: AboutPhotoItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="flex h-full w-full flex-col rounded-[28px] border-[2.5px] border-[#1E1B38] bg-white p-3.5 pb-11 shadow-[6px_8px_0px_#1E1B38]">
      <div
        className={`relative h-full w-full overflow-hidden rounded-[20px] border border-[#1E1B38]/15 bg-gradient-to-b ${ACCENT_GRADIENT_MAP[photo.accent]}`}
      >
        {!imgFailed && (
          <img
            src={photo.src}
            alt={photo.alt}
            draggable={false}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover select-none"
          />
        )}
      </div>
    </div>
  );
}

export function StackedPhotoDeck({ photos }: StackedPhotoDeckProps) {
  const {
    activeIndex,
    exitingIndex,
    exitDirection,
    dragOffsetX,
    stepTo,
    setIsPaused,
    dragHandlers,
  } = usePhotoDeck({ total: photos.length });

  const total = photos.length;

  return (
    <div
      className="relative mx-auto flex w-full max-w-[390px] flex-col items-center select-none sm:max-w-[430px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Decorative 4-Point Sparkle */}
      <svg
        viewBox="0 0 36 36"
        className="pointer-events-none absolute -left-4 -top-5 z-30 h-9 w-9 text-[#F6FF02] drop-shadow-[2px_2px_0px_#1E1B38]"
        aria-hidden="true"
      >
        <path
          d="M18 2L21.6 14.4L34 18L21.6 21.6L18 34L14.4 21.6L2 18L14.4 14.4L18 2Z"
          fill="currentColor"
          stroke="#1E1B38"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>

      {/* Deck Stage (3 Stacked Polaroid Cards) */}
      <div className="relative aspect-[4/4.85] w-full">
        {photos.map((photo, index) => {
          const relativePos = (index - activeIndex + total) % total;
          const isTop = relativePos === 0;
          const isExiting = index === exitingIndex;

          let transform = "translate3d(0, 0, 0) rotate(0deg) scale(1)";
          let zIndex = 20;
          let opacity = 1;

          if (isExiting) {
            const exitX = exitDirection === "left" ? -115 : 115;
            const exitRot = exitDirection === "left" ? -14 : 14;
            transform = `translate3d(${exitX}%, -12px, 0) rotate(${exitRot}deg) scale(0.95)`;
            zIndex = 30;
            opacity = 0;
          } else if (isTop) {
            const dragRot = dragOffsetX * 0.06;
            transform = `translate3d(${dragOffsetX}px, 0px, 0) rotate(${dragRot.toFixed(2)}deg) scale(1)`;
            zIndex = 25;
          } else if (relativePos === 1) {
            transform = "translate3d(16px, 10px, 0) rotate(3.5deg) scale(0.96)";
            zIndex = 15;
          } else if (relativePos === 2) {
            transform = "translate3d(-14px, 16px, 0) rotate(-3deg) scale(0.92)";
            zIndex = 10;
          }

          return (
            <div
              key={photo.id}
              {...(isTop ? dragHandlers : {})}
              style={{
                zIndex,
                opacity,
                transform,
                touchAction: isTop ? "none" : "auto",
              }}
              className={`absolute inset-0 transition-all duration-300 ease-out ${
                isTop ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
              }`}
            >
              <PolaroidFrame photo={photo} />
            </div>
          );
        })}
      </div>

      {/* 3 Indicator Dots */}
      <div className="mt-7 flex items-center gap-1.5 rounded-full border-2 border-[#1E1B38] bg-white/90 px-3.5 py-1.5 shadow-[2px_3px_0px_#1E1B38]">
        {photos.map((photo, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={photo.id}
              type="button"
              onClick={() => stepTo(idx, idx > activeIndex ? "left" : "right")}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2.5 rounded-full border border-[#1E1B38] transition-all ${
                active
                  ? "w-6 bg-[#5DE101]"
                  : "w-2.5 bg-[#6CAAFF]/40 hover:bg-[#6CAAFF]"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}