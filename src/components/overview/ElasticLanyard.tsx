"use client";

import { useSpringLanyard } from "@/hooks/useSpringLanyard";
import { LanyardPhysicsConfig } from "@/types/overview";

interface ElasticLanyardProps {
  config: LanyardPhysicsConfig;
}

export function ElasticLanyard({ config }: ElasticLanyardProps) {
  const { lanyardRef, isDragging, handlers } = useSpringLanyard(config);

  return (
    <div className="relative z-20 mx-auto w-[330px] select-none sm:w-[400px]">
      <div
        ref={lanyardRef}
        {...handlers}
        role="region"
        aria-label="Lanyard ID interaktif Lu'lu' Luthfiah"
        style={{
          transformOrigin: "50% 0%",
          touchAction: "none",
          willChange: "transform",
        }}
        className={`w-full ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <img
          src={config.svgPath}
          alt={config.svgAlt}
          draggable={false}
          className="pointer-events-none block h-auto w-full select-none drop-shadow-[0_18px_36px_rgba(30,27,56,0.14)]"
        />
      </div>
    </div>
  );
}