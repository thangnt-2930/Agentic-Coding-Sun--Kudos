"use client";

import { useState, useCallback } from "react";
import type { UserStats } from "@/types/live-board";

export function useUserStats(initialStats: UserStats) {
  const [stats, setStats] = useState<UserStats>(initialStats);
  const [isLoading, setIsLoading] = useState(false);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/users/me/stats");
      if (res.ok) {
        const data = (await res.json()) as UserStats;
        setStats(data);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { stats, refresh, isLoading };
}
