import { listKudos, getHighlightKudos } from "./kudos-service";
import { getSpotlightData } from "./spotlight-service";
import { getUserStats, getGiftRecipients, getRankUpgrades } from "./stats-service";
import type {
  KudosPost,
  UserStats,
  GiftRecipient,
  RankUpgrade,
  SpotlightData,
} from "@/types/live-board";

export interface LiveBoardData {
  kudos: KudosPost[];
  highlightKudos: KudosPost[];
  spotlightData: SpotlightData;
  userStats: UserStats;
  giftRecipients: GiftRecipient[];
  rankUpgrades: RankUpgrade[];
}

const DEFAULT_STATS: UserStats = {
  kudosReceived: 0,
  kudosSent: 0,
  heartsReceived: 0,
  secretBoxOpened: 0,
  secretBoxUnopened: 0,
};

const DEFAULT_SPOTLIGHT: SpotlightData = { totalKudos: 0, recipients: [] };

/**
 * Parallel-fetches everything the Live Board page needs in a single round trip.
 * Extracted so both `/kudos/page.tsx` (list) and `/kudos/[id]/page.tsx` (detail)
 * share the same data shape without duplicating the Promise.all.
 */
export async function loadLiveBoardData(userId: string): Promise<LiveBoardData> {
  const [
    kudosResult,
    highlightsResult,
    spotlightResult,
    statsResult,
    recipientsResult,
    upgradesResult,
  ] = await Promise.all([
    listKudos({ limit: 10 }, userId),
    getHighlightKudos({}, userId),
    getSpotlightData(),
    getUserStats(userId),
    getGiftRecipients(),
    getRankUpgrades(),
  ]);

  return {
    kudos: kudosResult.data?.data ?? [],
    highlightKudos: highlightsResult.data ?? [],
    spotlightData: spotlightResult.data ?? DEFAULT_SPOTLIGHT,
    userStats: statsResult.data ?? DEFAULT_STATS,
    giftRecipients: recipientsResult.data ?? [],
    rankUpgrades: upgradesResult.data ?? [],
  };
}
