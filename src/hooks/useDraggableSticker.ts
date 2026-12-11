"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseDraggableStickerOptions {
  onBringToFront: () => number;
}

export function useDraggableSticker({
  onBringToFront,
}: UseDraggableStickerOptions) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [zIndex, setZIndex] = useState(1);

  const physicsRef = useRef({
    currentX: 0,
    currentY: 0,
    targetX: 0,
    targetY: 0,
    vx: 0,
    vy: 0,
    rotation: 0,
    restingRotation: 0,
    scale: 1,
    dragging: false,
    pointerStartX: 0,
    pointerStartY: 0,
    originX: 0,
    originY: 0,
  });

  useEffect(() => {
    let rafId: number;

    const tick = () => {
      const state = physicsRef.current;

      if (state.dragging) {
        const prevX = state.currentX;
        const prevY = state.currentY;

        state.currentX += (state.targetX - state.currentX) * 0.42;
        state.currentY += (state.targetY - state.currentY) * 0.42;

        state.vx = state.currentX - prevX;
        state.vy = state.currentY - prevY;

        const targetRot = Math.max(-18, Math.min(18, state.vx * 0.65));
        state.rotation += (targetRot - state.rotation) * 0.28;
        state.scale += (1.08 - state.scale) * 0.25;
      } else {
        // Momentum glide & friction saat dilepas
        state.currentX += state.vx;
        state.currentY += state.vy;
        state.vx *= 0.88;
        state.vy *= 0.88;

        if (Math.abs(state.vx) < 0.02) state.vx = 0;
        if (Math.abs(state.vy) < 0.02) state.vy = 0;

        const glideRot =
          state.restingRotation +
          Math.max(-14, Math.min(14, state.vx * 0.5));
        state.rotation += (glideRot - state.rotation) * 0.16;
        state.scale += (1 - state.scale) * 0.2;
      }

      if (cardRef.current) {
        cardRef.current.style.transform = `translate3d(${state.currentX.toFixed(2)}px, ${state.currentY.toFixed(2)}px, 0) rotate(${state.rotation.toFixed(2)}deg) scale(${state.scale.toFixed(3)})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      event.stopPropagation();
      event.currentTarget.setPointerCapture(event.pointerId);

      const state = physicsRef.current;
      state.dragging = true;
      state.vx = 0;
      state.vy = 0;
      state.pointerStartX = event.clientX;
      state.pointerStartY = event.clientY;
      state.originX = state.currentX;
      state.originY = state.currentY;
      state.targetX = state.currentX;
      state.targetY = state.currentY;

      setZIndex(onBringToFront());
      setIsDragging(true);
    },
    [onBringToFront]
  );

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const state = physicsRef.current;
      if (!state.dragging) return;

      const deltaX = event.clientX - state.pointerStartX;
      const deltaY = event.clientY - state.pointerStartY;

      state.targetX = Math.max(-180, Math.min(760, state.originX + deltaX));
      state.targetY = Math.max(-220, Math.min(460, state.originY + deltaY));
    },
    []
  );

  const onPointerUp = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const state = physicsRef.current;
      if (!state.dragging) return;

      state.dragging = false;
      // Sedikit kemiringan organik alami saat stiker diletakkan
      state.restingRotation = Math.max(-5, Math.min(5, state.vx * 0.25));
      setIsDragging(false);

      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore if capture already ended
      }
    },
    []
  );

  return {
    cardRef,
    isDragging,
    zIndex,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
    },
  };
}