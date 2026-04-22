import { notFound, redirect } from "next/navigation";
import { createClient } from "@/libs/supabase/server";
import { AppHeader } from "@/components/shared/AppHeader";
import { AppFooter } from "@/components/shared/AppFooter";
import { LiveBoardPage } from "@/components/live-board/LiveBoardPage";
import { loadLiveBoardData } from "@/services/kudos/live-board-loader";
import { getKudoById } from "@/services/kudos/kudos-service";

export default async function KudoDetailRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?next=/kudos/${encodeURIComponent(id)}`);
  }

  const [liveBoard, kudoResult] = await Promise.all([
    loadLiveBoardData(user.id),
    getKudoById(id, user.id),
  ]);

  if (!kudoResult.data) {
    notFound();
  }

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
        initialOpenKudo={kudoResult.data}
        initialDetailVariant="loaded"
      />

      <AppFooter />
    </div>
  );
}
