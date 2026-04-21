"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { KudosHero } from "./KudosHero";
import { HighlightKudos } from "./HighlightKudos";
import { SpotlightBoard } from "./SpotlightBoard";
import { AllKudos } from "./AllKudos";
import { useKudoModalStore } from "@/libs/stores/kudo-modal-store";
import { getLocale } from "@/libs/i18n/locale";
import { liveBoardTranslations, type LiveBoardTranslations } from "@/libs/i18n/live-board-translations";
import type { Locale } from "@/libs/i18n/login-translations";
import type { KudosPost, UserStats, GiftRecipient, RankUpgrade, SpotlightData } from "@/types/live-board";

const SendKudosModal = dynamic(
  () => import("@/components/send-kudos/SendKudosModal").then((m) => m.SendKudosModal),
  { ssr: false },
);

interface LiveBoardPageProps {
  currentUserId: string;
  initialKudos: KudosPost[];
  highlightKudos: KudosPost[];
  spotlightData: SpotlightData;
  userStats: UserStats;
  giftRecipients: GiftRecipient[];
  rankUpgrades: RankUpgrade[];
}

export function LiveBoardPage({
  currentUserId,
  initialKudos,
  highlightKudos,
  spotlightData,
  userStats,
  giftRecipients,
  rankUpgrades,
}: LiveBoardPageProps) {
  const notifyCreated = useKudoModalStore((s) => s.notifyCreated);
  const [t, setT] = useState<LiveBoardTranslations>(liveBoardTranslations.vi);

  useEffect(() => {
    const locale: Locale = getLocale();
    setT(liveBoardTranslations[locale]);
  }, []);

  return (
    <div className="flex flex-col gap-16 lg:gap-[var(--spacing-section-gap)]">
      {/* Frame 532: KV + Highlight grouped with 64px gap */}
      <div className="flex flex-col gap-10 lg:gap-[var(--spacing-subsection-gap)]">
        {/* Hero Section */}
        <KudosHero
          title={t.heroTitle}
          inputPlaceholder={t.inputPlaceholder}
        />

        {/* Highlight Kudos Section */}
        <HighlightKudos
          subtitle={t.sectionSubtitle}
          title={t.highlightTitle}
          filterHashtagLabel={t.filterHashtag}
          filterDepartmentLabel={t.filterDepartment}
          initialKudos={highlightKudos}
          currentUserId={currentUserId}
          copyLinkLabel={t.copyLinkLabel}
          copyLinkToast={t.copyLinkToast}
          viewDetailsLabel={t.viewDetailsLabel}
        />
      </div>

      {/* Spotlight Board */}
      <SpotlightBoard
        subtitle={t.sectionSubtitle}
        title={t.spotlightTitle}
        data={spotlightData}
        kudosLabel={t.kudosCounter}
        searchPlaceholder={t.searchPlaceholder}
      />

      <SendKudosModal currentUserId={currentUserId} onSuccess={notifyCreated} />

      {/* All Kudos Section */}
      <AllKudos
        subtitle={t.sectionSubtitle}
        title={t.allKudosTitle}
        initialKudos={initialKudos}
        currentUserId={currentUserId}
        userStats={userStats}
        giftRecipients={giftRecipients}
        rankUpgrades={rankUpgrades}
        copyLinkLabel={t.copyLinkLabel}
        copyLinkToast={t.copyLinkToast}
        sidebarLabels={{
          kudosReceived: t.statKudosReceived,
          kudosSent: t.statKudosSent,
          heartsReceived: t.statHeartsReceived,
          secretBoxOpened: t.statSecretBoxOpened,
          secretBoxUnopened: t.statSecretBoxUnopened,
          openGift: t.openGiftButton,
          giftRecipientsTitle: t.sidebarGiftRecipientsTitle,
          rankUpgradesTitle: t.sidebarRankUpgradesTitle,
        }}
      />
    </div>
  );
}
