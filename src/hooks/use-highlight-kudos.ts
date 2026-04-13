"use client";

import { useState, useCallback, useEffect } from "react";
import type { KudosPost, Hashtag, Department } from "@/types/live-board";

interface HighlightFilters {
  hashtag: string | null;
  department: string | null;
}

interface UseHighlightKudosOptions {
  initialKudos: KudosPost[];
}

export function useHighlightKudos({ initialKudos }: UseHighlightKudosOptions) {
  const [kudos, setKudos] = useState<KudosPost[]>(initialKudos);
  const [filters, setFilters] = useState<HighlightFilters>({ hashtag: null, department: null });
  const [isLoading, setIsLoading] = useState(false);
  const [hashtags, setHashtags] = useState<Hashtag[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);

  useEffect(() => {
    Promise.all([
      fetch("/api/hashtags").then((r) => r.ok ? r.json() as Promise<Hashtag[]> : Promise.resolve([])),
      fetch("/api/departments").then((r) => r.ok ? r.json() as Promise<Department[]> : Promise.resolve([])),
    ]).then(([h, d]) => {
      setHashtags(Array.isArray(h) ? h : []);
      setDepartments(Array.isArray(d) ? d : []);
    }).catch(() => {
      // Dropdown data fetch failed — filters will be empty
    });
  }, []);

  const refetch = useCallback(async (newFilters: HighlightFilters) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (newFilters.hashtag) params.set("hashtag", newFilters.hashtag);
      if (newFilters.department) params.set("department", newFilters.department);

      const res = await fetch(`/api/kudos/highlights?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setKudos(Array.isArray(data) ? data as KudosPost[] : []);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const setHashtagFilter = useCallback(
    (hashtagId: string | null) => {
      const newFilters = { ...filters, hashtag: hashtagId };
      setFilters(newFilters);
      refetch(newFilters);
    },
    [filters, refetch],
  );

  const setDepartmentFilter = useCallback(
    (departmentId: string | null) => {
      const newFilters = { ...filters, department: departmentId };
      setFilters(newFilters);
      refetch(newFilters);
    },
    [filters, refetch],
  );

  return {
    kudos,
    filters,
    setHashtagFilter,
    setDepartmentFilter,
    isLoading,
    hashtags,
    departments,
  };
}
