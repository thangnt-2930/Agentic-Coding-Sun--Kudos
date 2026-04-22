import { redirect } from "next/navigation";
import { createClient } from "@/libs/supabase/server";
import { AppHeader } from "@/components/shared/AppHeader";
import { AppFooter } from "@/components/shared/AppFooter";
import { LiveBoardPage } from "@/components/live-board/LiveBoardPage";
import { loadLiveBoardData } from "@/services/kudos/live-board-loader";

export default async function KudoDetailNotFound() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const liveBoard = await loadLiveBoardData(user.id);

  return (
    <div className="relative min-h-screen bg-[var(--color-bg-primary)]">
      <AppHeader activePath="/kudos" />

      <LiveBoardPage
        currentUserId={user.id}
        initialKudos={liveBoard.kudos}
        highlightKudos={liveBoard.highlightKudos}
        spotlightData={liveBoard.spotlightData}
        userStats={liveBoard.userStats}
        giftRecipients={liveBoard.giftRecipients}
        rankUpgrades={liveBoard.rankUpgrades}
        initialOpenKudo={null}
        initialDetailVariant="not-found"
      />

      <AppFooter />
    </div>
  );
}
