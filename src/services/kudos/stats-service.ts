import { createClient } from "@/libs/supabase/server";
import type { UserStats, GiftRecipient, RankUpgrade } from "@/types/live-board";

export async function getUserStats(
  userId: string,
): Promise<{ data: UserStats | null; error: string | null }> {
  const supabase = await createClient();

  const { data: receivedKudosIds } = await supabase
    .from("kudos")
    .select("id")
    .eq("receiver_id", userId);

  const kudosIdList = receivedKudosIds?.map((k) => k.id) ?? [];

  const [kudosReceived, kudosSent, heartsReceived, boxOpened, boxUnopened] =
    await Promise.all([
      supabase
        .from("kudos")
        .select("*", { count: "exact", head: true })
        .eq("receiver_id", userId),
      supabase
        .from("kudos")
        .select("*", { count: "exact", head: true })
        .eq("sender_id", userId),
      kudosIdList.length > 0
        ? supabase
            .from("hearts")
            .select("*", { count: "exact", head: true })
            .in("kudos_id", kudosIdList)
        : Promise.resolve({ count: 0 }),
      supabase
        .from("secret_boxes")
        .select("*", { count: "exact", head: true })
        .eq("user_id", userId)
        .eq("opened", true),
      supabase
        .from("secret_boxes")
        .select("*", { count: "exact", head: true })
        .eq("user_id", userId)
        .eq("opened", false),
    ]);

  return {
    data: {
      kudosReceived: kudosReceived.count ?? 0,
      kudosSent: kudosSent.count ?? 0,
      heartsReceived: heartsReceived.count ?? 0,
      secretBoxOpened: boxOpened.count ?? 0,
      secretBoxUnopened: boxUnopened.count ?? 0,
    },
    error: null,
  };
}

export async function openSecretBox(
  userId: string,
): Promise<{ data: { giftDescription: string } | null; error: string | null }> {
  const supabase = await createClient();

  const { data: box, error: findError } = await supabase
    .from("secret_boxes")
    .select("id, gift_description")
    .eq("user_id", userId)
    .eq("opened", false)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (findError) {
    return { data: null, error: findError.message };
  }

  if (!box) {
    return { data: null, error: "No unopened secret boxes available" };
  }

  const { error: updateError } = await supabase
    .from("secret_boxes")
    .update({ opened: true, opened_at: new Date().toISOString() })
    .eq("id", box.id);

  if (updateError) {
    return { data: null, error: updateError.message };
  }

  return {
    data: { giftDescription: box.gift_description },
    error: null,
  };
}

export async function getGiftRecipients(): Promise<{
  data: GiftRecipient[] | null;
  error: string | null;
}> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("secret_boxes")
    .select(
      "id, gift_description, opened_at, user:profiles!secret_boxes_user_id_fkey(id, name, avatar_url)",
    )
    .eq("opened", true)
    .order("opened_at", { ascending: false })
    .limit(10);

  if (error) {
    return { data: null, error: error.message };
  }

  const recipients: GiftRecipient[] = (data ?? []).map((row) => {
    const user = row.user as unknown as Record<string, string>;
    return {
      id: user.id,
      name: user.name,
      avatarUrl: user.avatar_url,
      giftDescription: row.gift_description,
    };
  });

  return { data: recipients, error: null };
}

export async function getRankUpgrades(): Promise<{
  data: RankUpgrade[] | null;
  error: string | null;
}> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("profiles")
    .select("id, name, avatar_url, hero_title")
    .not("hero_title", "is", null)
    .order("updated_at", { ascending: false })
    .limit(10);

  if (error) {
    return { data: null, error: error.message };
  }

  const upgrades: RankUpgrade[] = (data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    avatarUrl: row.avatar_url,
    newHeroTitle: row.hero_title ?? "",
  }));

  return { data: upgrades, error: null };
}
