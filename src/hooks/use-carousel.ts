"use client";

import { useState, useCallback, useRef } from "react";

interface UseCarouselOptions {
  total: number;
  initialIndex?: number;
}

interface TouchHandlers {
  onTouchStart: (e: React.TouchEvent) => void;
  onTouchMove: (e: React.TouchEvent) => void;
  onTouchEnd: () => void;
}

export function useCarousel({ total, initialIndex = 0 }: UseCarouselOptions) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const touchStartX = useRef(0);
  const touchDeltaX = useRef(0);

  const isFirst = currentIndex === 0;
  const isLast = currentIndex >= total - 1;

  const next = useCallback(() => {
    setCurrentIndex((prev) => Math.min(prev + 1, total - 1));
  }, [total]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const goTo = useCallback(
    (index: number) => {
      setCurrentIndex(Math.max(0, Math.min(index, total - 1)));
    },
    [total],
  );

  const reset = useCallback(() => {
    setCurrentIndex(0);
  }, []);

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
      if (touchDeltaX.current < -SWIPE_THRESHOLD && !isLast) {
        next();
      } else if (touchDeltaX.current > SWIPE_THRESHOLD && !isFirst) {
        prev();
      }
      touchDeltaX.current = 0;
    },
  };

  return {
    currentIndex,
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
