import { createClient } from "@/libs/supabase/server";
import { redirect } from "next/navigation";
import { AppHeader } from "@/components/shared/AppHeader";
import { AppFooter } from "@/components/shared/AppFooter";
import { LiveBoardPage } from "@/components/live-board/LiveBoardPage";
import { loadLiveBoardData } from "@/services/kudos/live-board-loader";

export default async function KudosPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const data = await loadLiveBoardData(user.id);

  return (
    <div className="relative min-h-screen bg-[var(--color-bg-primary)]">
      <AppHeader activePath="/kudos" />

      <LiveBoardPage
        currentUserId={user.id}
        initialKudos={data.kudos}
        highlightKudos={data.highlightKudos}
        spotlightData={data.spotlightData}
        userStats={data.userStats}
        giftRecipients={data.giftRecipients}
        rankUpgrades={data.rankUpgrades}
      />

      <AppFooter />
    </div>
  );
}
