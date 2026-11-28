'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

/** Poster tilt at the far left/right of a row (rotateZ, -6deg … +6deg). */
const MAX_ROTATION_DEG = 6;
/** Radius of the fan-shaped arc the poster follows across a row (20–40px looks right). */
const ARC_RADIUS_PX = 30;

type Point = { x: number; y: number };

/**
 * Pointer tracking for the /events hover list. The poster follows the pointer's X inside the
 * active row, stays locked to the row's vertical middle, tilts up to ±6° and rides a 30px arc
 * (highest in the middle). Transforms are written straight to the DOM once per animation frame,
 * so moving the mouse never re-renders React. Reduced motion keeps the follow but drops tilt + arc.
 */
export function useFloatingPoster() {
  const containerRef = useRef<HTMLElement | null>(null);
  const posterWrapRef = useRef<HTMLDivElement | null>(null); // absolute wrapper, moved to the pointer
  const posterCardRef = useRef<HTMLDivElement | null>(null); // inner card: arc offset + rotation

  const rafRef = useRef<number | null>(null);
  const pointerRef = useRef<Point | null>(null);
  const rowRectRef = useRef<DOMRect | null>(null);
  const activeIdRef = useRef<string | null>(null);
  const reducedMotionRef = useRef(false);

  const [activeId, setActiveId] = useState<string | null>(null);

  const applyTransforms = useCallback((baseX: number, baseY: number, normalizedX: number) => {
    const wrap = posterWrapRef.current;
    const card = posterCardRef.current;
    if (!wrap || !card) return;

    let arcX = 0;
    let arcY = 0;
    let rotZ = 0;

    if (!reducedMotionRef.current) {
      // normalizedX -1 … 1 maps to an angle of -90° … +90° on the arc.
      const angle = clamp(normalizedX, -1, 1) * (Math.PI / 2);
      arcX = Math.sin(angle) * ARC_RADIUS_PX; // outward left/right
      arcY = -Math.cos(angle) * ARC_RADIUS_PX; // -r (highest) in the middle, ~0 at the edges
      rotZ = clamp(normalizedX, -1, 1) * MAX_ROTATION_DEG;
    }

    wrap.style.transform = `translate3d(${baseX}px, ${baseY}px, 0)`;
    card.style.transform = `translate3d(0px, 0px, 0) translate3d(${arcX.toFixed(2)}px, ${arcY.toFixed(
      2,
    )}px, 0) rotateZ(${rotZ.toFixed(2)}deg)`;
  }, []);

  const scheduleUpdate = useCallback(() => {
    if (rafRef.current != null) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;

      const container = containerRef.current;
      const rowRect = rowRectRef.current;
      const p = pointerRef.current;
      if (!container || !rowRect || !p || !activeIdRef.current) return;

      const containerRect = container.getBoundingClientRect();

      // X follows the pointer within the active row.
      const localXInRow = clamp(p.x - rowRect.left, 0, rowRect.width);
      const mid = rowRect.width / 2;
      const normalizedX = mid > 0 ? clamp((localXInRow - mid) / mid, -1, 1) : 0; // left -1, centre 0, right +1

      // Row-local → container-local, for absolute positioning.
      const baseX = clamp(rowRect.left - containerRect.left + localXInRow, 0, containerRect.width);
      // Y is locked to the middle of the row.
      const baseY = clamp(rowRect.top - containerRect.top + rowRect.height / 2, 0, containerRect.height);

      applyTransforms(baseX, baseY, normalizedX);
    });
  }, [applyTransforms]);

  const cancelRaf = useCallback(() => {
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mq.matches;
    const onChange = () => {
      reducedMotionRef.current = mq.matches;
      scheduleUpdate(); // re-place the poster without (or with) tilt and arc
    };
    mq.addEventListener('change', onChange);
    return () => {
      mq.removeEventListener('change', onChange);
      cancelRaf();
    };
  }, [scheduleUpdate, cancelRaf]);

  /** Start showing `id`'s poster. Without a pointer (keyboard focus) it sits in the row's centre. */
  const activate = useCallback(
    (id: string, rowEl: HTMLElement, pointer?: Point) => {
      const rect = rowEl.getBoundingClientRect();
      activeIdRef.current = id;
      rowRectRef.current = rect;
      pointerRef.current = pointer ?? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      setActiveId(id);
      scheduleUpdate();
    },
    [scheduleUpdate],
  );

  /** Pointer moved inside row `id` (re-reads the row box in case the layout shifted). */
  const moveInRow = useCallback(
    (id: string, rowEl: HTMLElement, pointer: Point) => {
      if (activeIdRef.current !== id) return;
      rowRectRef.current = rowEl.getBoundingClientRect();
      pointerRef.current = pointer;
      scheduleUpdate();
    },
    [scheduleUpdate],
  );

  /** Pointer moved anywhere over the list while a row is active. */
  const moveInContainer = useCallback(
    (pointer: Point) => {
      if (!activeIdRef.current) return;
      pointerRef.current = pointer;
      scheduleUpdate();
    },
    [scheduleUpdate],
  );

  /** Hide the poster, if `id` is still the active row. */
  const deactivate = useCallback(
    (id: string) => {
      if (activeIdRef.current !== id) return;
      activeIdRef.current = null;
      rowRectRef.current = null;
      pointerRef.current = null;
      setActiveId(null);
      cancelRaf();
    },
    [cancelRaf],
  );

  return {
    activeId,
    containerRef,
    posterWrapRef,
    posterCardRef,
    activate,
    moveInRow,
    moveInContainer,
    deactivate,
  };
}
