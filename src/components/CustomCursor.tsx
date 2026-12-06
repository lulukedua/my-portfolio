"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const shockedTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    let animationFrame: number | null = null;
    let isVisible = false;

    const animate = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;

      cursor.style.left = `${currentX}px`;
      cursor.style.top = `${currentY}px`;

      if (
        Math.abs(targetX - currentX) > 0.1 ||
        Math.abs(targetY - currentY) > 0.1
      ) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        animationFrame = null;
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      targetX = event.clientX;
      targetY = event.clientY;

      if (!isVisible) {
        currentX = targetX;
        currentY = targetY;
        isVisible = true;

        cursor.style.left = `${currentX}px`;
        cursor.style.top = `${currentY}px`;
        cursor.classList.add("is-visible");
      }

      if (animationFrame === null) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (shockedTimeout.current) {
        clearTimeout(shockedTimeout.current);
      }

      cursor.classList.add("is-shocked");
      shockedTimeout.current = setTimeout(() => {
        cursor.classList.remove("is-shocked");
        shockedTimeout.current = null;
      }, 450);
    };

    const handlePointerOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) {
        isVisible = false;
        cursor.classList.remove("is-visible");

        if (animationFrame !== null) {
          cancelAnimationFrame(animationFrame);
          animationFrame = null;
        }
      }
    };

    const handleBlur = () => {
      isVisible = false;
      cursor.classList.remove("is-visible");

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
      }
    };

    document.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerdown", handlePointerDown, { capture: true });
    document.addEventListener("pointerout", handlePointerOut);
    window.addEventListener("blur", handleBlur);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerdown", handlePointerDown, { capture: true });
      document.removeEventListener("pointerout", handlePointerOut);
      window.removeEventListener("blur", handleBlur);

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }

      if (shockedTimeout.current) {
        clearTimeout(shockedTimeout.current);
      }
    };
  }, []);

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <img className="cursor-normal" src="/ubeee.svg" alt="" draggable={false} />
      <img className="cursor-shocked" src="/ubeeekaget.svg" alt="" draggable={false} />
    </div>
  );
}