import { createClient } from "@/libs/supabase/server";

export async function toggleHeart(
  kudosId: string,
  userId: string,
): Promise<{ data: { liked: boolean; heartCount: number } | null; error: string | null }> {
  const supabase = await createClient();

  const { data: existing } = await supabase
    .from("hearts")
    .select("id")
    .eq("kudos_id", kudosId)
    .eq("user_id", userId)
    .maybeSingle();

  if (existing) {
    const { error } = await supabase
      .from("hearts")
      .delete()
      .eq("id", existing.id);

    if (error) {
      return { data: null, error: error.message };
    }
  } else {
    const { error } = await supabase
      .from("hearts")
      .insert({ kudos_id: kudosId, user_id: userId });

    if (error) {
      return { data: null, error: error.message };
    }
  }

  const { count } = await supabase
    .from("hearts")
    .select("*", { count: "exact", head: true })
    .eq("kudos_id", kudosId);

  return {
    data: {
      liked: !existing,
      heartCount: count ?? 0,
    },
    error: null,
  };
}

export async function isLiked(
  kudosId: string,
  userId: string,
): Promise<boolean> {
  const supabase = await createClient();

  const { data } = await supabase
    .from("hearts")
    .select("id")
    .eq("kudos_id", kudosId)
    .eq("user_id", userId)
    .maybeSingle();

  return !!data;
}
