"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS, NAV_SCROLL_CONFIG } from "@/data/navigation";
import { NavItem, SectionId } from "@/types/navigation";

interface UseFloatingNavOptions {
  items?: readonly NavItem[];
  revealThreshold?: number;
  viewportOffsetRatio?: number;
}

export function useFloatingNav({
  items = NAV_ITEMS,
  revealThreshold = NAV_SCROLL_CONFIG.revealThreshold,
  viewportOffsetRatio = NAV_SCROLL_CONFIG.viewportOffsetRatio,
}: UseFloatingNavOptions = {}) {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>(items[0].id);

  useEffect(() => {
    let ticking = false;

    const updateNavigationState = () => {
      const currentScrollY = window.scrollY;
      setIsVisible(currentScrollY > revealThreshold);

      const anchorY = window.innerHeight * viewportOffsetRatio;
      let currentActive: SectionId = items[0].id;

      for (const item of items) {
        const sectionEl = document.getElementById(item.id);
        if (!sectionEl) continue;

        const { top } = sectionEl.getBoundingClientRect();
        if (top <= anchorY) {
          currentActive = item.id;
        }
      }

      setActiveSection(currentActive);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateNavigationState);
        ticking = true;
      }
    };

    updateNavigationState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items, revealThreshold, viewportOffsetRatio]);

  return {
    isVisible,
    activeSection,
  };
}