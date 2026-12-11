"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ProjectDrawerTab, ProjectMapPin } from "@/types/projects";

export function useProjectMap(projects: readonly ProjectMapPin[]) {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ProjectDrawerTab>("overview");
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const livePanRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragStateRef = useRef<{
    active: boolean;
    startClientX: number;
    startClientY: number;
    originPanX: number;
    originPanY: number;
  }>({
    active: false,
    startClientX: 0,
    startClientY: 0,
    originPanX: 0,
    originPanY: 0,
  });

  useEffect(() => {
    livePanRef.current = pan;
  }, [pan]);

  const selectedIndex = useMemo(
    () => projects.findIndex((project) => project.id === selectedId),
    [projects, selectedId]
  );

  const selectedProject =
    selectedIndex >= 0 ? projects[selectedIndex] : null;

  const focusPin = useCallback((pin: ProjectMapPin) => {
    const targetViewportX = 72;
    const targetViewportY = 50;

    const rawPanX = (targetViewportX - pin.mapX) * 0.72;
    const rawPanY = (targetViewportY - pin.mapY) * 0.72;

    const nextPan = {
      x: Math.max(-55, Math.min(55, rawPanX)),
      y: Math.max(-55, Math.min(55, rawPanY)),
    };

    livePanRef.current = nextPan;
    setPan(nextPan);
    setZoomLevel((prev) => (prev < 1.25 ? 1.35 : prev));
  }, []);

  const selectProject = useCallback(
    (projectId: string) => {
      const target = projects.find((item) => item.id === projectId);
      setSelectedId(projectId);
      setActiveTab("overview");
      if (target) focusPin(target);
    },
    [focusPin, projects]
  );

  const closeDrawer = useCallback(() => {
    setSelectedId(null);
    livePanRef.current = { x: 0, y: 0 };
    setPan({ x: 0, y: 0 });
    setZoomLevel(1);
  }, []);

  const goNextStop = useCallback(() => {
    if (projects.length === 0) return;
    const nextIdx =
      selectedIndex < 0 ? 0 : (selectedIndex + 1) % projects.length;
    const nextPin = projects[nextIdx];
    setSelectedId(nextPin.id);
    setActiveTab("overview");
    focusPin(nextPin);
  }, [focusPin, projects, selectedIndex]);

  const goPreviousStop = useCallback(() => {
    if (projects.length === 0) return;
    const prevIdx =
      selectedIndex <= 0 ? projects.length - 1 : selectedIndex - 1;
    const prevPin = projects[prevIdx];
    setSelectedId(prevPin.id);
    setActiveTab("overview");
    focusPin(prevPin);
  }, [focusPin, projects, selectedIndex]);

  const zoomIn = useCallback(() => {
    setZoomLevel((prev) => Math.min(2.1, Number((prev + 0.25).toFixed(2))));
  }, []);

  const zoomOut = useCallback(() => {
    setZoomLevel((prev) => Math.max(1, Number((prev - 0.25).toFixed(2))));
  }, []);

  const resetCamera = useCallback(() => {
    setSelectedId(null);
    livePanRef.current = { x: 0, y: 0 };
    setPan({ x: 0, y: 0 });
    setZoomLevel(1);
  }, []);

  const onMapPointerDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if ((event.target as HTMLElement).closest("button, a, aside")) return;

      event.currentTarget.setPointerCapture(event.pointerId);
      dragStateRef.current = {
        active: true,
        startClientX: event.clientX,
        startClientY: event.clientY,
        originPanX: livePanRef.current.x,
        originPanY: livePanRef.current.y,
      };
      setIsDragging(true);
    },
    []
  );

  const onMapPointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const state = dragStateRef.current;
      if (!state.active || !viewportRef.current || !canvasRef.current) return;

      const rect = viewportRef.current.getBoundingClientRect();
      const deltaX = ((event.clientX - state.startClientX) / rect.width) * 100;
      const deltaY = ((event.clientY - state.startClientY) / rect.height) * 100;

      const nextX = Math.max(-55, Math.min(55, state.originPanX + deltaX));
      const nextY = Math.max(-55, Math.min(55, state.originPanY + deltaY));

      livePanRef.current = { x: nextX, y: nextY };
      canvasRef.current.style.transform = `translate3d(${nextX.toFixed(2)}%, ${nextY.toFixed(2)}%, 0) scale(${zoomLevel})`;
    },
    [zoomLevel]
  );

  const onMapPointerUp = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (!dragStateRef.current.active) return;
      dragStateRef.current.active = false;
      setIsDragging(false);
      setPan(livePanRef.current);

      try {
        event.currentTarget.releasePointerCapture(event.pointerId);
      } catch {
        // Ignore if already released
      }
    },
    []
  );

  const cameraTransform = `translate3d(${pan.x.toFixed(2)}%, ${pan.y.toFixed(2)}%, 0) scale(${zoomLevel})`;

  return {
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
    mapDragHandlers: {
      onPointerDown: onMapPointerDown,
      onPointerMove: onMapPointerMove,
      onPointerUp: onMapPointerUp,
      onPointerCancel: onMapPointerUp,
    },
  };
}