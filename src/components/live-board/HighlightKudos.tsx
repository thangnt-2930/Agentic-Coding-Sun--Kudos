"use client";

import { useEffect, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { DisplaySectionHeader } from "./DisplaySectionHeader";
import { DropdownFilter } from "./DropdownFilter";
import { KudosCarousel } from "./KudosCarousel";
import { CarouselPagination } from "./CarouselPagination";
import { Toast } from "./Toast";
import { useCarousel } from "@/hooks/use-carousel";
import { useHighlightKudos } from "@/hooks/use-highlight-kudos";
import { useHeartToggle, buildHeartInitial } from "@/hooks/use-heart-toggle";
import { useClipboard } from "@/hooks/use-clipboard";
import type { KudosPost } from "@/types/live-board";

interface HighlightKudosProps {
  subtitle: string;
  title: string;
  filterHashtagLabel: string;
  filterDepartmentLabel: string;
  initialKudos: KudosPost[];
  currentUserId?: string | null;
  copyLinkLabel?: string;
  copyLinkToast?: string;
  viewDetailsLabel?: string;
}

export function HighlightKudos({
  subtitle,
  title,
  filterHashtagLabel,
  filterDepartmentLabel,
  initialKudos,
  currentUserId = null,
  copyLinkLabel = "Copy Link",
  copyLinkToast = "Link copied — ready to share!",
  viewDetailsLabel = "Xem chi tiết",
}: HighlightKudosProps) {
  const {
    kudos,
    filters,
    setHashtagFilter,
    setDepartmentFilter,
    hashtags,
    departments,
  } = useHighlightKudos({ initialKudos });

  const carousel = useCarousel({ total: kudos.length, loop: true });
  const router = useRouter();

  const handleViewDetails = useCallback(
    (id: string) => {
      router.push(`/kudos/${encodeURIComponent(id)}`, { scroll: false });
    },
    [router],
  );

  // Initial heart state map per kudos
  const heartInitial = useMemo(() => buildHeartInitial(kudos), [kudos]);
  const hearts = useHeartToggle(heartInitial);

  // Map kudoId → senderId for self-heart guard (hashtag/department filter re-runs)
  const senderById = useMemo(() => {
    const m = new Map<string, string>();
    for (const k of kudos) m.set(k.id, k.senderId);
    return m;
  }, [kudos]);

  const handleHeartToggle = useCallback(
    (kudosId: string) => {
      const senderId = senderById.get(kudosId);
      hearts.toggleHeart(kudosId, { senderId, currentUserId });
    },
    [hearts, senderById, currentUserId],
  );

  const isHeartDisabled = useCallback(
    (kudosId: string) => !!currentUserId && senderById.get(kudosId) === currentUserId,
    [senderById, currentUserId],
  );

  const { copy, showToast, toastMessage, dismissToast } = useClipboard();

  const handleCopyLink = useCallback(
    (kudosId: string) => {
      const url = `${window.location.origin}/kudos/${kudosId}`;
      copy(url, copyLinkToast);
    },
    [copy, copyLinkToast],
  );

  // Reset carousel to first card when filters change
  useEffect(() => {
    carousel.reset();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.hashtag, filters.department]);

  return (
    <section className="w-full px-4 sm:px-10 lg:px-[var(--spacing-page-x)]">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <DisplaySectionHeader subtitle={subtitle} title={title} />

        <div className="flex items-center gap-2">
          <DropdownFilter
            label={filterHashtagLabel}
            options={hashtags}
            value={filters.hashtag}
            onChange={setHashtagFilter}
          />
          <DropdownFilter
            label={filterDepartmentLabel}
            options={departments}
            value={filters.department}
            onChange={setDepartmentFilter}
          />
        </div>
      </div>

      {kudos.length > 0 ? (
        <>
          <KudosCarousel
            kudos={kudos}
            currentIndex={carousel.currentIndex}
            visualIndex={carousel.visualIndex}
            isAnimating={carousel.isAnimating}
            loop
            onPrev={carousel.prev}
            onNext={carousel.next}
            isFirst={carousel.isFirst}
            isLast={carousel.isLast}
            touchHandlers={carousel.touchHandlers}
            isLiked={hearts.isLiked}
            heartCount={hearts.heartCount}
            isHeartDisabled={isHeartDisabled}
            onHeartToggle={handleHeartToggle}
            onCopyLink={handleCopyLink}
            copyLinkLabel={copyLinkLabel}
            viewDetailsLabel={viewDetailsLabel}
            onViewDetails={handleViewDetails}
          />

          <div className="flex justify-center mt-6">
            <CarouselPagination
              currentIndex={carousel.currentIndex}
              total={kudos.length}
              onPrev={carousel.prev}
              onNext={carousel.next}
              isFirst={carousel.isFirst}
              isLast={carousel.isLast}
            />
          </div>
        </>
      ) : (
        <p className="font-[family-name:var(--font-montserrat)] text-base text-white/50 py-8">
          No highlight kudos available.
        </p>
      )}

      {showToast && <Toast message={toastMessage} onDismiss={dismissToast} />}
    </section>
  );
}
