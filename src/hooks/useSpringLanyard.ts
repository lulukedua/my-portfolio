"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LanyardPhysicsConfig } from "@/types/overview";

export function useSpringLanyard(config: LanyardPhysicsConfig) {
  const lanyardRef = useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const physicsRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    angle: 0,
    vAngle: 0,
    dragging: false,
    pointerStartX: 0,
    pointerStartY: 0,
    originX: 0,
    originY: 0,
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion) {
      physicsRef.current.vx = config.initialImpulseX;
      physicsRef.current.vAngle = -0.35;
    }
  }, [config.initialImpulseX]);

  useEffect(() => {
    let rafId: number;

    const animate = () => {
      const state = physicsRef.current;

      if (!state.dragging) {
        const forceX = -config.stiffness * state.x;
        const forceY = -config.stiffness * state.y;

        state.vx = (state.vx + forceX) * config.damping;
        state.vy = (state.vy + forceY) * config.damping;

        state.x += state.vx;
        state.y += state.vy;
      }

      // Simulasi inersia ayunan sudut agar terasa lembut dan natural
      const targetAngle = Math.max(
        -18,
        Math.min(18, -state.x * 0.085 - state.vx * 0.32)
      );
      const angularForce = (targetAngle - state.angle) * 0.12;
      state.vAngle = (state.vAngle + angularForce) * 0.84;
      state.angle += state.vAngle;

      // Elastisitas vertikal halus tanpa melepas bagian atas SVG dari tepi layar
      const stretchY = Math.max(0.96, Math.min(1.12, 1 + state.y / 680));

      if (lanyardRef.current) {
        lanyardRef.current.style.transform = `translate3d(${(state.x * 0.35).toFixed(2)}px, 0px, 0) rotate(${state.angle.toFixed(2)}deg) scaleY(${stretchY.toFixed(4)})`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [config.damping, config.stiffness]);

  const onPointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      event.currentTarget.setPointerCapture(event.pointerId);
      const state = physicsRef.current;
      state.dragging = true;
      state.vx = 0;
      state.vy = 0;
      state.pointerStartX = event.clientX;
      state.pointerStartY = event.clientY;
      state.originX = state.x;
      state.originY = state.y;
      setIsDragging(true);
    },
    []
  );

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const state = physicsRef.current;
      if (!state.dragging) return;

      const deltaX = event.clientX - state.pointerStartX;
      const deltaY = event.clientY - state.pointerStartY;

      const nextX = Math.max(
        -config.maxDragX,
        Math.min(config.maxDragX, state.originX + deltaX)
      );
      const nextY = Math.max(
        -25,
        Math.min(config.maxDragY, state.originY + deltaY)
      );

      state.vx = (nextX - state.x) * 0.35;
      state.vy = (nextY - state.y) * 0.35;
      state.x = nextX;
      state.y = nextY;
    },
    [config.maxDragX, config.maxDragY]
  );

  const onPointerUp = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const state = physicsRef.current;
      if (!state.dragging) return;
      state.dragging = false;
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
    lanyardRef,
    isDragging,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: onPointerUp,
    },
  };
}