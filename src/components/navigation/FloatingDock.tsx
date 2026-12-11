"use client";

import { NAV_ITEMS } from "@/data/navigation";
import { useFloatingNav } from "@/hooks/useFloatingNav";
import { NavItem } from "@/types/navigation";
import { DockItem } from "./DockItem";

interface FloatingDockProps {
  items?: readonly NavItem[];
}

export default function FloatingDock({ items = NAV_ITEMS }: FloatingDockProps) {
  const { isVisible, activeSection } = useFloatingNav({ items });

  return (
    <nav
      aria-label="Navigasi utama"
      className={`fixed z-40 transition-all duration-300 ease-out
        bottom-5 left-1/2 -translate-x-1/2 flex flex-row gap-2 rounded-full border border-white/60 bg-white/45 p-2 shadow-[0_8px_32px_rgba(30,41,59,0.12)] backdrop-blur-xl
        md:bottom-auto md:left-6 md:top-1/2 md:-translate-x-0 md:-translate-y-1/2 md:flex-col md:gap-2.5 md:p-2.5
        ${
          isVisible
            ? "pointer-events-auto translate-y-0 opacity-100 md:translate-x-0"
            : "pointer-events-none translate-y-6 opacity-0 md:translate-y-0 md:-translate-x-6"
        }`}
    >
      {items.map((item) => (
        <DockItem
          key={item.id}
          item={item}
          isActive={activeSection === item.id}
        />
      ))}
    </nav>
  );
}