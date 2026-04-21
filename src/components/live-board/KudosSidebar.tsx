import { StatsPanel } from "./StatsPanel";
import { OpenGiftButton } from "./OpenGiftButton";
import { GiftRecipientsList } from "./GiftRecipientsList";
import { RankUpgradesList } from "./RankUpgradesList";
import type { UserStats, GiftRecipient, RankUpgrade } from "@/types/live-board";

interface KudosSidebarProps {
  stats: UserStats;
  giftRecipients: GiftRecipient[];
  rankUpgrades: RankUpgrade[];
  labels: {
    kudosReceived: string;
    kudosSent: string;
    heartsReceived: string;
    secretBoxOpened: string;
    secretBoxUnopened: string;
    openGift: string;
    giftRecipientsTitle: string;
    rankUpgradesTitle: string;
  };
  onOpenGift?: () => void;
}

export function KudosSidebar({
  stats,
  giftRecipients,
  rankUpgrades,
  labels,
  onOpenGift,
}: KudosSidebarProps) {
  return (
    <aside className="flex flex-col gap-8 w-full lg:w-[345px] shrink-0">
      <StatsPanel
        stats={stats}
        labels={{
          kudosReceived: labels.kudosReceived,
          kudosSent: labels.kudosSent,
          heartsReceived: labels.heartsReceived,
          secretBoxOpened: labels.secretBoxOpened,
          secretBoxUnopened: labels.secretBoxUnopened,
        }}
      />

      <OpenGiftButton
        label={labels.openGift}
        disabled={stats.secretBoxUnopened === 0}
        onClick={onOpenGift}
      />

      <GiftRecipientsList
        title={labels.giftRecipientsTitle}
        recipients={giftRecipients}
      />

      <RankUpgradesList
        title={labels.rankUpgradesTitle}
        upgrades={rankUpgrades}
      />
    </aside>
  );
}
