"use client";

import { useState, useCallback, useRef, useEffect } from "react";

interface UseCarouselOptions {
  total: number;
  initialIndex?: number;
  /**
   * When true, the carousel loops infinitely and exposes a `visualIndex`
   * that covers a virtual extended track [clone_last, ...items, clone_first].
   * After animating onto a clone, `visualIndex` snaps back to the real item
   * with `isAnimating = false` so the jump is invisible.
   */
  loop?: boolean;
  /** Matches the CSS `transition-duration` on the track. */
  transitionMs?: number;
}

interface TouchHandlers {
  onTouchStart: (e: React.TouchEvent) => void;
  onTouchMove: (e: React.TouchEvent) => void;
  onTouchEnd: () => void;
}

const TRANSITION_MS_DEFAULT = 300;

export function useCarousel({
  total,
  initialIndex = 0,
  loop = false,
  transitionMs = TRANSITION_MS_DEFAULT,
}: UseCarouselOptions) {
  // In loop mode the track has `total + 2` slots.
  // visualIndex 0         = clone of last item
  // visualIndex 1..total  = real items (real index = visualIndex - 1)
  // visualIndex total + 1 = clone of first item
  const [visualIndex, setVisualIndex] = useState(loop ? initialIndex + 1 : initialIndex);
  const [isAnimating, setIsAnimating] = useState(true);
  const touchStartX = useRef(0);
  const touchDeltaX = useRef(0);

  const currentIndex = loop
    ? // Map visualIndex back to the real item index: clones show the wrapped card.
      visualIndex === 0
        ? total - 1
        : visualIndex === total + 1
          ? 0
          : visualIndex - 1
    : visualIndex;

  const isFirst = loop ? false : currentIndex === 0;
  const isLast = loop ? false : currentIndex >= total - 1;

  const next = useCallback(() => {
    setIsAnimating(true);
    if (loop) {
      setVisualIndex((v) => v + 1);
    } else {
      setVisualIndex((v) => Math.min(v + 1, total - 1));
    }
  }, [loop, total]);

  const prev = useCallback(() => {
    setIsAnimating(true);
    if (loop) {
      setVisualIndex((v) => v - 1);
    } else {
      setVisualIndex((v) => Math.max(v - 1, 0));
    }
  }, [loop]);

  const goTo = useCallback(
    (index: number) => {
      setIsAnimating(true);
      const clamped = Math.max(0, Math.min(index, total - 1));
      setVisualIndex(loop ? clamped + 1 : clamped);
    },
    [loop, total],
  );

  const reset = useCallback(() => {
    setIsAnimating(true);
    setVisualIndex(loop ? 1 : 0);
  }, [loop]);

  // When visualIndex lands on a clone (0 or total+1), wait for the animation,
  // then jump (without animation) to the real item that matches the clone.
  useEffect(() => {
    if (!loop) return;
    if (visualIndex !== 0 && visualIndex !== total + 1) return;

    const timer = setTimeout(() => {
      setIsAnimating(false);
      setVisualIndex(visualIndex === 0 ? total : 1);
    }, transitionMs);
    return () => clearTimeout(timer);
  }, [loop, visualIndex, total, transitionMs]);

  // Re-enable animations on the frame after a snap, so the next click transitions smoothly.
  useEffect(() => {
    if (isAnimating) return;
    const raf1 = requestAnimationFrame(() => {
      const raf2 = requestAnimationFrame(() => setIsAnimating(true));
      return () => cancelAnimationFrame(raf2);
    });
    return () => cancelAnimationFrame(raf1);
  }, [isAnimating]);

  const SWIPE_THRESHOLD = 50;

  const touchHandlers: TouchHandlers = {
    onTouchStart: (e: React.TouchEvent) => {
      touchStartX.current = e.touches[0].clientX;
      touchDeltaX.current = 0;
    },
    onTouchMove: (e: React.TouchEvent) => {
      touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
    },
    onTouchEnd: () => {
      if (touchDeltaX.current < -SWIPE_THRESHOLD) {
        if (loop || !isLast) next();
      } else if (touchDeltaX.current > SWIPE_THRESHOLD) {
        if (loop || !isFirst) prev();
      }
      touchDeltaX.current = 0;
    },
  };

  return {
    currentIndex,
    visualIndex,
    isAnimating,
    next,
    prev,
    goTo,
    reset,
    isFirst,
    isLast,
    total,
    touchHandlers,
  };
}
