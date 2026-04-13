"use client";

import { useState, useCallback, useRef } from "react";

interface HeartState {
  liked: boolean;
  count: number;
}

export function useHeartToggle(initialStates: Map<string, HeartState>) {
  const [states, setStates] = useState<Map<string, HeartState>>(initialStates);
  const debounceTimers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const isLiked = useCallback(
    (kudosId: string) => states.get(kudosId)?.liked ?? false,
    [states],
  );

  const heartCount = useCallback(
    (kudosId: string) => states.get(kudosId)?.count ?? 0,
    [states],
  );

  const toggleHeart = useCallback(
    (kudosId: string) => {
      setStates((prev) => {
        const next = new Map(prev);
        const current = next.get(kudosId) ?? { liked: false, count: 0 };
        const newLiked = !current.liked;
        next.set(kudosId, {
          liked: newLiked,
          count: current.count + (newLiked ? 1 : -1),
        });
        return next;
      });

      const existing = debounceTimers.current.get(kudosId);
      if (existing) clearTimeout(existing);

      const timer = setTimeout(async () => {
        try {
          const res = await fetch(`/api/kudos/${kudosId}/heart`, { method: "POST" });
          if (res.ok) {
            const data = (await res.json()) as { liked: boolean; heartCount: number };
            setStates((prev) => {
              const next = new Map(prev);
              next.set(kudosId, { liked: data.liked, count: data.heartCount });
              return next;
            });
          }
        } catch {
          // Revert on failure handled by server reconciliation
        }
        debounceTimers.current.delete(kudosId);
      }, 300);

      debounceTimers.current.set(kudosId, timer);
    },
    [],
  );

  return { isLiked, heartCount, toggleHeart };
}
