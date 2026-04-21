"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { KudosPost } from "@/types/live-board";

interface HeartState {
  liked: boolean;
  count: number;
}

type ToggleOptions = {
  /** Kudo's sender id — used to prevent self-heart client-side. */
  senderId?: string;
  /** Currently authenticated user id. */
  currentUserId?: string | null;
};

export function useHeartToggle(initialStates: Map<string, HeartState>) {
  const [states, setStates] = useState<Map<string, HeartState>>(initialStates);
  const pending = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  // Merge in any new kudos (from loadMore, filter, prepend) without overwriting
  // optimistic state the user has already produced for existing ids.
  useEffect(() => {
    setStates((prev) => {
      let changed = false;
      const next = new Map(prev);
      for (const [id, s] of initialStates) {
        if (!next.has(id)) {
          next.set(id, s);
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [initialStates]);

  const isLiked = useCallback(
    (kudosId: string) => states.get(kudosId)?.liked ?? false,
    [states],
  );

  const heartCount = useCallback(
    (kudosId: string) => states.get(kudosId)?.count ?? 0,
    [states],
  );

  const toggleHeart = useCallback(
    (kudosId: string, opts?: ToggleOptions) => {
      if (opts?.senderId && opts.currentUserId && opts.senderId === opts.currentUserId) {
        return; // self-heart blocked
      }

      let nextLiked = false;
      setStates((prev) => {
        const next = new Map(prev);
        const current = next.get(kudosId) ?? { liked: false, count: 0 };
        nextLiked = !current.liked;
        next.set(kudosId, {
          liked: nextLiked,
          count: Math.max(0, current.count + (nextLiked ? 1 : -1)),
        });
        return next;
      });

      const existing = pending.current.get(kudosId);
      if (existing) clearTimeout(existing);

      const timer = setTimeout(async () => {
        pending.current.delete(kudosId);
        try {
          const method = nextLiked ? "POST" : "DELETE";
          const res = await fetch(`/api/kudos/${kudosId}/heart`, { method });
          if (res.ok) {
            const data = (await res.json()) as { liked: boolean; heartCount: number };
            setStates((prev) => {
              const next = new Map(prev);
              next.set(kudosId, { liked: data.liked, count: data.heartCount });
              return next;
            });
          } else if (res.status === 403) {
            // Self-heart blocked server-side — revert optimistic.
            setStates((prev) => {
              const next = new Map(prev);
              const current = next.get(kudosId);
              if (current) {
                next.set(kudosId, {
                  liked: !current.liked,
                  count: Math.max(0, current.count + (current.liked ? -1 : 1)),
                });
              }
              return next;
            });
          }
        } catch {
          // Network error — leave optimistic state; user can retry.
        }
      }, 300);

      pending.current.set(kudosId, timer);
    },
    [],
  );

  return { isLiked, heartCount, toggleHeart };
}

// Helper: build the Map initialiser from a list of kudos.
export function buildHeartInitial(kudos: KudosPost[]): Map<string, HeartState> {
  const m = new Map<string, HeartState>();
  for (const k of kudos) m.set(k.id, { liked: k.isLikedByCurrentUser, count: k.heartCount });
  return m;
}
