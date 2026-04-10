"use client";

import { useState, useEffect, useCallback } from "react";

interface UseScrollspyOptions {
  enabled?: boolean;
}

export function useScrollspy(
  sectionIds: string[],
  options: UseScrollspyOptions = {}
) {
  const { enabled = true } = options;
  const [activeId, setActiveId] = useState(sectionIds[0] ?? "");

  const updateActiveId = useCallback(
    (id: string) => {
      setActiveId(id);
    },
    []
  );

  useEffect(() => {
    if (!enabled || sectionIds.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        threshold: 0.3,
        rootMargin: "-100px 0px -50% 0px",
      }
    );

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [sectionIds, enabled]);

  return { activeId, setActiveId: updateActiveId };
}
