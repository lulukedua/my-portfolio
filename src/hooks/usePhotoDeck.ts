"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UsePhotoDeckOptions {
  total: number;
  autoPlayMs?: number;
}

export function usePhotoDeck({
  total,
  autoPlayMs = 3800,
}: UsePhotoDeckOptions) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [exitingIndex, setExitingIndex] = useState<number | null>(null);
  const [exitDirection, setExitDirection] = useState<"left" | "right">("left");
  const [isPaused, setIsPaused] = useState(false);
  const [dragOffsetX, setDragOffsetX] = useState(0);

  const pointerStartXRef = useRef<number | null>(null);
  const isTransitioningRef = useRef(false);

  const stepTo = useCallback(
    (nextIndex: number, direction: "left" | "right" = "left") => {
      if (total <= 1 || isTransitioningRef.current) return;

      isTransitioningRef.current = true;
      setExitDirection(direction);
      setExitingIndex(activeIndex);
      setActiveIndex((nextIndex + total) % total);
      setDragOffsetX(0);

      window.setTimeout(() => {
        setExitingIndex(null);
        isTransitioningRef.current = false;
      }, 340);
    },
    [activeIndex, total]
  );

  const next = useCallback(() => {
    stepTo(activeIndex + 1, "left");
  }, [activeIndex, stepTo]);

  const prev = useCallback(() => {
    stepTo(activeIndex - 1, "right");
  }, [activeIndex, stepTo]);

  useEffect(() => {
    if (isPaused || total <= 1) return;

    const timer = window.setInterval(() => {
      next();
    }, autoPlayMs);

    return () => window.clearInterval(timer);
  }, [autoPlayMs, isPaused, next, total]);

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      pointerStartXRef.current = event.clientX;
      event.currentTarget.setPointerCapture(event.pointerId);
    },
    []
  );

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (pointerStartXRef.current === null) return;
      const deltaX = event.clientX - pointerStartXRef.current;
      setDragOffsetX(Math.max(-140, Math.min(140, deltaX)));
    },
    []
  );

  const onPointerUp = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (pointerStartXRef.current === null) return;
      const deltaX = event.clientX - pointerStartXRef.current;
      pointerStartXRef.current = null;

      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore if capture already released
      }

      if (Math.abs(deltaX) > 45) {
        stepTo(
          deltaX < 0 ? activeIndex + 1 : activeIndex - 1,
          deltaX < 0 ? "left" : "right"
        );
      } else if (Math.abs(deltaX) < 8) {
        // Tap / klik singkat langsung slice ke foto berikutnya
        next();
      } else {
        setDragOffsetX(0);
      }
    },
    [activeIndex, next, stepTo]
  );

  return {
    activeIndex,
    exitingIndex,
    exitDirection,
    dragOffsetX,
    next,
    prev,
    stepTo,
    setIsPaused,
    dragHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
    },
  };
}