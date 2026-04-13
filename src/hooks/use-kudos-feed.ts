"use client";

import { useState, useCallback } from "react";
import type { KudosPost, PaginatedResponse } from "@/types/live-board";

interface UseKudosFeedOptions {
  initialKudos: KudosPost[];
  initialCursor?: string | null;
}

export function useKudosFeed({ initialKudos, initialCursor }: UseKudosFeedOptions) {
  const [kudos, setKudos] = useState<KudosPost[]>(initialKudos);
  const [nextCursor, setNextCursor] = useState<string | null>(initialCursor ?? null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const hasMore = nextCursor !== null;

  const loadMore = useCallback(async () => {
    if (!nextCursor || isLoading) return;

    setIsLoading(true);
    try {
      const params = new URLSearchParams({ cursor: nextCursor, limit: "10" });
      if (activeFilter) params.set("hashtag", activeFilter);

      const res = await fetch(`/api/kudos?${params.toString()}`);
      if (res.ok) {
        const raw = await res.json();
        const data = raw as PaginatedResponse<KudosPost>;
        if (Array.isArray(data?.data)) {
          setKudos((prev) => [...prev, ...data.data]);
          setNextCursor(data.nextCursor ?? null);
        }
      }
    } finally {
      setIsLoading(false);
    }
  }, [nextCursor, isLoading, activeFilter]);

  const filterByHashtag = useCallback(async (tag: string | null) => {
    setActiveFilter(tag);
    setIsLoading(true);
    try {
      const params = new URLSearchParams({ limit: "10" });
      if (tag) params.set("hashtag", tag);

      const res = await fetch(`/api/kudos?${params.toString()}`);
      if (res.ok) {
        const raw = await res.json();
        const data = raw as PaginatedResponse<KudosPost>;
        if (Array.isArray(data?.data)) {
          setKudos(data.data);
          setNextCursor(data.nextCursor ?? null);
        }
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const prependKudos = useCallback((newKudos: KudosPost) => {
    setKudos((prev) => [newKudos, ...prev]);
  }, []);

  return { kudos, loadMore, hasMore, isLoading, filterByHashtag, activeFilter, prependKudos };
}
