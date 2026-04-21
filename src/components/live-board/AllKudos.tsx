"use client";

import { useEffect, useRef, useCallback, useMemo } from "react";
import { DisplaySectionHeader } from "./DisplaySectionHeader";
import { KudoCard } from "./KudoCard";
import { KudosSidebar } from "./KudosSidebar";
import { Toast } from "./Toast";
import { useKudosFeed } from "@/hooks/use-kudos-feed";
import { useKudoModalStore } from "@/libs/stores/kudo-modal-store";
import { useHeartToggle, buildHeartInitial } from "@/hooks/use-heart-toggle";
import { useClipboard } from "@/hooks/use-clipboard";
import { useUserStats } from "@/hooks/use-user-stats";
import type { KudosPost, UserStats, GiftRecipient, RankUpgrade } from "@/types/live-board";

interface AllKudosProps {
  subtitle: string;
  title: string;
  initialKudos: KudosPost[];
  currentUserId?: string | null;
  userStats: UserStats;
  giftRecipients: GiftRecipient[];
  rankUpgrades: RankUpgrade[];
  copyLinkLabel: string;
  copyLinkToast: string;
  sidebarLabels: {
    kudosReceived: string;
    kudosSent: string;
    heartsReceived: string;
    secretBoxOpened: string;
    secretBoxUnopened: string;
    openGift: string;
    giftRecipientsTitle: string;
    rankUpgradesTitle: string;
  };
}

export function AllKudos({
  subtitle,
  title,
  initialKudos,
  currentUserId = null,
  userStats: initialUserStats,
  giftRecipients,
  rankUpgrades,
  copyLinkLabel,
  copyLinkToast,
  sidebarLabels,
}: AllKudosProps) {
  const feed = useKudosFeed({ initialKudos });
  const { stats, refresh: refreshStats } = useUserStats(initialUserStats);
  const { copy, showToast, toastMessage, dismissToast } = useClipboard();
  const pendingKudo = useKudoModalStore((s) => s.pendingKudo);
  const consumePending = useKudoModalStore((s) => s.consumePending);

  useEffect(() => {
    if (pendingKudo) {
      feed.prependKudos(pendingKudo);
      consumePending();
    }
  }, [pendingKudo, feed, consumePending]);

  const heartInitial = useMemo(() => buildHeartInitial(feed.kudos), [feed.kudos]);
  const hearts = useHeartToggle(heartInitial);

  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && feed.hasMore && !feed.isLoading) {
          feed.loadMore();
        }
      },
      { rootMargin: "200px" },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [feed]);

  const handleHashtagClick = useCallback(
    (tag: string) => {
      feed.filterByHashtag(tag);
    },
    [feed],
  );

  const handleHeartToggle = useCallback(
    (kudosId: string, senderId: string) => {
      hearts.toggleHeart(kudosId, { senderId, currentUserId });
      setTimeout(refreshStats, 500);
    },
    [hearts, refreshStats, currentUserId],
  );

  const handleCopyLink = useCallback(
    (kudosId: string) => {
      const url = `${window.location.origin}/kudos/${kudosId}`;
      copy(url, copyLinkToast);
    },
    [copy, copyLinkToast],
  );

  return (
    <section className="w-full px-4 sm:px-10 lg:px-[var(--spacing-page-x)]">
      <DisplaySectionHeader subtitle={subtitle} title={title} />

      <div className="flex flex-col lg:flex-row gap-10 mt-10">
        {/* Feed */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">
          {feed.kudos.map((k) => (
            <KudoCard
              key={k.id}
              kudos={k}
              liked={hearts.isLiked(k.id)}
              heartCount={hearts.heartCount(k.id)}
              heartDisabled={!!currentUserId && k.senderId === currentUserId}
              onHeartToggle={() => handleHeartToggle(k.id, k.senderId)}
              onCopyLink={() => handleCopyLink(k.id)}
              copyLinkLabel={copyLinkLabel}
              onHashtagClick={handleHashtagClick}
            />
          ))}

          {/* Empty state */}
          {feed.kudos.length === 0 && !feed.isLoading && (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <p className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-white/50">
                Chưa có Kudos nào
              </p>
              <p className="font-[family-name:var(--font-montserrat)] text-base text-white/30">
                Hãy là người đầu tiên gửi lời cảm ơn!
              </p>
            </div>
          )}

          {/* Infinite scroll sentinel */}
          <div ref={sentinelRef} className="h-4" />

          {feed.isLoading && (
            <div className="flex justify-center py-8">
              <div className="w-8 h-8 border-2 border-[var(--color-accent-gold)] border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>

        {/* Sidebar */}
        <KudosSidebar
          stats={stats}
          giftRecipients={giftRecipients}
          rankUpgrades={rankUpgrades}
          labels={sidebarLabels}
        />
      </div>

      {showToast && <Toast message={toastMessage} onDismiss={dismissToast} />}
    </section>
  );
}
