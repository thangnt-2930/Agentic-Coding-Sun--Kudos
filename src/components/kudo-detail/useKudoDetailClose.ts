"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";

/**
 * Centralised close handler for Kudo Detail Modal.
 * Always navigates to `/kudos` with `scroll: false` (per ADR-3) — deterministic
 * across deep-link and in-board entries. History stack grows by one; acceptable.
 */
export function useKudoDetailClose() {
  const router = useRouter();
  return useCallback(() => {
    router.push("/kudos", { scroll: false });
  }, [router]);
}
