"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { HashtagBadge } from "@/components/live-board/HashtagBadge";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import { useClipboard } from "@/hooks/use-clipboard";
import { Toast } from "@/components/live-board/Toast";
import type { KudosPost } from "@/types/live-board";
import { KudoDetailHeader } from "./KudoDetailHeader";
import { KudoDetailMeta } from "./KudoDetailMeta";
import { KudoDetailTitle } from "./KudoDetailTitle";
import { KudoDetailMessage } from "./KudoDetailMessage";
import { KudoDetailImages } from "./KudoDetailImages";
import { KudoDetailFooter } from "./KudoDetailFooter";
import { KudoDetailFallback } from "./KudoDetailFallback";
import { useKudoDetailClose } from "./useKudoDetailClose";

export type KudoDetailVariant = "loaded" | "skeleton" | "not-found" | "error";

interface KudoDetailModalProps {
  kudo: KudosPost | null;
  variant?: KudoDetailVariant;
  currentUserId?: string | null;
  copyLinkToast?: string;
}

interface HeartState {
  liked: boolean;
  count: number;
}

export function KudoDetailModal({
  kudo,
  variant = "loaded",
  currentUserId = null,
  copyLinkToast = "Đã sao chép link",
}: KudoDetailModalProps) {
  const router = useRouter();
  const close = useKudoDetailClose();
  const containerRef = useRef<HTMLDivElement>(null);
  useFocusTrap(containerRef, true);

  const [heart, setHeart] = useState<HeartState>(() => ({
    liked: kudo?.isLikedByCurrentUser ?? false,
    count: kudo?.heartCount ?? 0,
  }));

  // If the modal is remounted with a different kudo, sync heart state.
  useEffect(() => {
    setHeart({
      liked: kudo?.isLikedByCurrentUser ?? false,
      count: kudo?.heartCount ?? 0,
    });
  }, [kudo?.id, kudo?.isLikedByCurrentUser, kudo?.heartCount]);

  const { copy, showToast, toastMessage, dismissToast } = useClipboard();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [close]);

  const handleCopyLink = useCallback(() => {
    if (!kudo) return;
    const url = `${window.location.origin}/kudos/${kudo.id}`;
    copy(url, copyLinkToast);
  }, [kudo, copy, copyLinkToast]);

  const handleHashtagClick = useCallback(
    (tag: string) => {
      router.push(`/kudos?hashtag=${encodeURIComponent(tag)}`, { scroll: false });
    },
    [router],
  );

  const heartDisabled =
    !!kudo && !!currentUserId && kudo.senderId === currentUserId;

  const handleHeartToggle = useCallback(async () => {
    if (!kudo || heartDisabled) return;
    const next = !heart.liked;
    setHeart((prev) => ({
      liked: next,
      count: Math.max(0, prev.count + (next ? 1 : -1)),
    }));
    try {
      const method = next ? "POST" : "DELETE";
      const res = await fetch(`/api/kudos/${kudo.id}/heart`, { method });
      if (res.ok) {
        const data = (await res.json()) as { liked: boolean; heartCount: number };
        setHeart({ liked: data.liked, count: data.heartCount });
      } else if (res.status === 403) {
        // Self-heart rejected server-side — revert optimistic flip.
        setHeart((prev) => ({
          liked: !prev.liked,
          count: Math.max(0, prev.count + (prev.liked ? -1 : 1)),
        }));
      }
    } catch {
      // Network error — leave optimistic state; user can retry.
    }
  }, [kudo, heart.liked, heartDisabled]);

  return (
    <div
      style={{ zIndex: "var(--z-modal-backdrop)" }}
      className="fixed inset-0 flex items-center justify-center bg-black/55 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={variant === "loaded" && kudo ? "kudo-detail-title" : undefined}
        style={{ zIndex: "var(--z-modal)" }}
        className="relative w-full max-w-[720px] max-h-[90vh] overflow-y-auto bg-[var(--color-card-bg-cream)] rounded-3xl p-6 sm:p-8 lg:p-10 flex flex-col gap-6 shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
      >
        {variant !== "loaded" || !kudo ? (
          <KudoDetailFallback
            variant={variant === "loaded" ? "skeleton" : variant}
            onClose={close}
            onRetry={variant === "error" ? () => router.refresh() : undefined}
          />
        ) : (
          <>
            <KudoDetailHeader sender={kudo.sender} receiver={kudo.receiver} />
            <KudoDetailMeta createdAt={kudo.createdAt} />
            {kudo.title && <KudoDetailTitle>{kudo.title}</KudoDetailTitle>}
            <KudoDetailMessage html={kudo.message} />
            <KudoDetailImages images={kudo.images} />
            {kudo.hashtags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {kudo.hashtags.map((tag) => (
                  <HashtagBadge key={tag} tag={tag} onClick={handleHashtagClick} />
                ))}
              </div>
            )}
            <KudoDetailFooter
              liked={heart.liked}
              heartCount={heart.count}
              heartDisabled={heartDisabled}
              onHeartToggle={handleHeartToggle}
              onCopyLink={handleCopyLink}
              onClose={close}
            />
          </>
        )}
      </div>
      {showToast && <Toast message={toastMessage} onDismiss={dismissToast} />}
    </div>
  );
}
