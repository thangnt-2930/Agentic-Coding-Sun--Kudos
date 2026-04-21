import { createClient } from "@/libs/supabase/server";

type HeartResult = { data: { liked: boolean; heartCount: number } | null; error: string | null };

async function countHearts(supabase: Awaited<ReturnType<typeof createClient>>, kudosId: string) {
  const { count } = await supabase
    .from("hearts")
    .select("*", { count: "exact", head: true })
    .eq("kudos_id", kudosId);
  return count ?? 0;
}

async function ensureNotSelfHeart(
  supabase: Awaited<ReturnType<typeof createClient>>,
  kudosId: string,
  userId: string,
): Promise<string | null> {
  const { data } = await supabase
    .from("kudos")
    .select("sender_id")
    .eq("id", kudosId)
    .maybeSingle();
  if (!data) return "Kudo not found";
  if (data.sender_id === userId) return "Bạn không thể thả tim cho kudo của chính mình.";
  return null;
}

export async function likeKudo(kudosId: string, userId: string): Promise<HeartResult> {
  const supabase = await createClient();

  const guardError = await ensureNotSelfHeart(supabase, kudosId, userId);
  if (guardError) return { data: null, error: guardError };

  // Idempotent insert — ignore unique-constraint race from double-clicks.
  const { error } = await supabase
    .from("hearts")
    .upsert(
      { kudos_id: kudosId, user_id: userId },
      { onConflict: "kudos_id,user_id", ignoreDuplicates: true },
    );
  if (error) return { data: null, error: error.message };

  const heartCount = await countHearts(supabase, kudosId);
  return { data: { liked: true, heartCount }, error: null };
}

export async function unlikeKudo(kudosId: string, userId: string): Promise<HeartResult> {
  const supabase = await createClient();

  // Idempotent delete — if no row, silently succeed.
  const { error } = await supabase
    .from("hearts")
    .delete()
    .eq("kudos_id", kudosId)
    .eq("user_id", userId);
  if (error) return { data: null, error: error.message };

  const heartCount = await countHearts(supabase, kudosId);
  return { data: { liked: false, heartCount }, error: null };
}

// Retained for backward compatibility. New callers should prefer likeKudo / unlikeKudo.
export async function toggleHeart(kudosId: string, userId: string): Promise<HeartResult> {
  const supabase = await createClient();
  const { data: existing } = await supabase
    .from("hearts")
    .select("id")
    .eq("kudos_id", kudosId)
    .eq("user_id", userId)
    .maybeSingle();

  return existing ? unlikeKudo(kudosId, userId) : likeKudo(kudosId, userId);
}

export async function isLiked(kudosId: string, userId: string): Promise<boolean> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("hearts")
    .select("id")
    .eq("kudos_id", kudosId)
    .eq("user_id", userId)
    .maybeSingle();
  return !!data;
}
