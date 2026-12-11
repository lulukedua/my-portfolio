"use client";

import { useCallback, useRef } from "react";
import { useDraggableSticker } from "@/hooks/useDraggableSticker";
import { TechStickerItem, TechStickerKey } from "@/types/overview";

interface DraggableTechDockProps {
  stickers: readonly TechStickerItem[];
}

function TechIconGraphic({ id }: { id: TechStickerKey }) {
  switch (id) {
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className="h-11 w-11 sm:h-12 sm:w-12" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#111827" />
          <path
            d="M8.4 16.4V7.6L17 18.6M15.6 7.6V13.4"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case "typescript":
      return (
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#3178C6] text-lg font-extrabold tracking-tight text-white sm:h-12 sm:w-12 sm:text-xl">
          TS
        </div>
      );
    case "kotlin":
      return (
        <svg viewBox="0 0 24 24" className="h-10 w-10 sm:h-11 sm:w-11" aria-hidden="true">
          <defs>
            <linearGradient id="kotlinHeroGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7F52FF" />
              <stop offset="50%" stopColor="#C711E1" />
              <stop offset="100%" stopColor="#E44857" />
            </linearGradient>
          </defs>
          <path d="M2.5 2.5H21.5L12 12L21.5 21.5H2.5V2.5Z" fill="url(#kotlinHeroGrad)" />
        </svg>
      );
    case "dart":
      return (
        <svg viewBox="0 0 24 24" className="h-10 w-10 sm:h-11 sm:w-11" aria-hidden="true">
          <path d="M6 6L13.5 2.5L21 10V18L13.5 21.5L6 14V6Z" fill="#0175C2" />
          <path d="M6 6L13.5 13.5V21.5L6 14V6Z" fill="#13B9FD" />
          <path d="M13.5 2.5L21 10H13.5V2.5Z" fill="#00D2B8" />
        </svg>
      );
    case "flutter":
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-10 w-10 text-[#0284C7] sm:h-11 sm:w-11"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="h-11 w-11 sm:h-12 sm:w-12" aria-hidden="true">
          <path
            d="M11.9 2.5C8.3 2.5 8.6 4.1 8.6 4.1V6H12.1V6.6H6.9C6.9 6.6 4.5 6.3 4.5 10C4.5 13.7 6.6 13.5 6.6 13.5H7.9V11.7C7.9 11.7 7.8 9.7 9.9 9.7H13.4C13.4 9.7 15.3 9.7 15.3 7.9V4.5C15.3 4.5 15.6 2.5 11.9 2.5ZM10 3.7C10.4 3.7 10.8 4 10.8 4.4C10.8 4.8 10.4 5.2 10 5.2C9.6 5.2 9.2 4.8 9.2 4.4C9.2 4 9.6 3.7 10 3.7Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21.5C15.7 21.5 15.4 19.9 15.4 19.9V18H11.9V17.4H17.1C17.1 17.4 19.5 17.7 19.5 14C19.5 10.3 17.4 10.5 17.4 10.5H16.1V12.3C16.1 12.3 16.2 14.3 14.1 14.3H10.6C10.6 14.3 8.7 14.3 8.7 16.1V19.5C8.7 19.5 8.4 21.5 12.1 21.5ZM14 20.3C13.6 20.3 13.2 20 13.2 19.6C13.2 19.2 13.6 18.8 14 18.8C14.4 18.8 14.8 19.2 14.8 19.6C14.8 20 14.4 20.3 14 20.3Z"
            fill="#FFD43B"
          />
        </svg>
      );
  }
}

interface DraggableTechCardProps {
  item: TechStickerItem;
  onBringToFront: () => number;
}

function DraggableTechCard({ item, onBringToFront }: DraggableTechCardProps) {
  const { cardRef, isDragging, zIndex, handlers } = useDraggableSticker({
    onBringToFront,
  });

  return (
    <div
      ref={cardRef}
      {...handlers}
      aria-label={item.name}
      style={{
        zIndex,
        touchAction: "none",
        willChange: "transform",
      }}
      className={`group relative flex h-[72px] w-[72px] select-none items-center justify-center rounded-[22px] border border-[#1E1B38]/10 bg-white shadow-[0_10px_24px_rgba(30,27,56,0.08)] sm:h-[80px] sm:w-[80px] ${
        isDragging
          ? "cursor-grabbing shadow-[0_20px_38px_rgba(30,27,56,0.2)]"
          : "cursor-grab hover:shadow-[0_14px_28px_rgba(30,27,56,0.13)]"
      }`}
    >
      <TechIconGraphic id={item.id} />

      <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#1E1B38] px-2.5 py-0.5 font-mono text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
        {item.name}
      </span>
    </div>
  );
}

export function DraggableTechDock({ stickers }: DraggableTechDockProps) {
  const topZIndexRef = useRef(30);

  const handleBringToFront = useCallback(() => {
    topZIndexRef.current += 1;
    return topZIndexRef.current;
  }, []);

  return (
    <div className="relative z-30 flex flex-wrap items-center gap-3.5 sm:gap-4">
      {stickers.map((item) => (
        <DraggableTechCard
          key={item.id}
          item={item}
          onBringToFront={handleBringToFront}
        />
      ))}
    </div>
  );
}