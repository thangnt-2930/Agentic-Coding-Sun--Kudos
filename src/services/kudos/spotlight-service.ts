import { createClient } from "@/libs/supabase/server";
import type { SpotlightData } from "@/types/live-board";

export async function getSpotlightData(): Promise<{
  data: SpotlightData | null;
  error: string | null;
}> {
  const supabase = await createClient();

  const { count: totalKudos } = await supabase
    .from("kudos")
    .select("*", { count: "exact", head: true });

  const { data, error } = await supabase
    .from("kudos")
    .select("receiver_id, receiver:profiles!kudos_receiver_id_fkey(id, name)")
    .order("created_at", { ascending: false });

  if (error) {
    return { data: null, error: error.message };
  }

  const countMap = new Map<string, { name: string; count: number }>();
  for (const row of data ?? []) {
    const receiver = row.receiver as unknown as { id: string; name: string };
    const existing = countMap.get(receiver.id);
    if (existing) {
      existing.count++;
    } else {
      countMap.set(receiver.id, { name: receiver.name, count: 1 });
    }
  }

  const recipients = Array.from(countMap.entries())
    .map(([userId, { name, count }]) => ({
      userId,
      name,
      kudosCount: count,
    }))
    .sort((a, b) => b.kudosCount - a.kudosCount)
    .slice(0, 200);

  return {
    data: {
      totalKudos: totalKudos ?? 0,
      recipients,
    },
    error: null,
  };
}
