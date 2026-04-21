import { createClient } from "@/libs/supabase/server";
import { redirect } from "next/navigation";
import { AppHeader } from "@/components/shared/AppHeader";
import { AppFooter } from "@/components/shared/AppFooter";
import { LiveBoardPage } from "@/components/live-board/LiveBoardPage";
import { listKudos, getHighlightKudos } from "@/services/kudos/kudos-service";
import { getSpotlightData } from "@/services/kudos/spotlight-service";
import { getUserStats, getGiftRecipients, getRankUpgrades } from "@/services/kudos/stats-service";

export default async function KudosPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const [kudosResult, highlightsResult, spotlightResult, statsResult, recipientsResult, upgradesResult] =
    await Promise.all([
      listKudos({ limit: 10 }, user.id),
      getHighlightKudos({}, user.id),
      getSpotlightData(),
      getUserStats(user.id),
      getGiftRecipients(),
      getRankUpgrades(),
    ]);

  return (
    <div className="relative min-h-screen bg-[var(--color-bg-primary)]">
      <AppHeader activePath="/kudos" />

      <LiveBoardPage
        currentUserId={user.id}
        initialKudos={kudosResult.data?.data ?? []}
        highlightKudos={highlightsResult.data ?? []}
        spotlightData={spotlightResult.data ?? { totalKudos: 0, recipients: [] }}
        userStats={statsResult.data ?? { kudosReceived: 0, kudosSent: 0, heartsReceived: 0, secretBoxOpened: 0, secretBoxUnopened: 0 }}
        giftRecipients={recipientsResult.data ?? []}
        rankUpgrades={upgradesResult.data ?? []}
      />

      <AppFooter />
    </div>
  );
}
