import { createClient } from "@/libs/supabase/server";
import type { Hashtag } from "@/types/live-board";
import type { CreateHashtagInput } from "./schemas";

export async function createOrGetHashtag(
  input: CreateHashtagInput,
): Promise<{ data: Hashtag | null; error: string | null }> {
  const supabase = await createClient();
  const normalized = input.name.toLowerCase();

  const existing = await supabase
    .from("hashtags")
    .select("id, name")
    .ilike("name", normalized)
    .maybeSingle();

  if (existing.data) {
    return { data: { id: existing.data.id, name: existing.data.name }, error: null };
  }

  const { data, error } = await supabase
    .from("hashtags")
    .insert({ name: normalized })
    .select("id, name")
    .single();

  if (error) {
    return { data: null, error: error.message };
  }

  return { data: { id: data.id, name: data.name }, error: null };
}

export async function listHashtags(
  search?: string,
  limit = 20,
): Promise<{ data: Hashtag[] | null; error: string | null }> {
  const supabase = await createClient();
  let query = supabase
    .from("hashtags")
    .select("id, name")
    .order("name")
    .limit(limit);

  if (search) {
    query = query.ilike("name", `%${search}%`);
  }

  const { data, error } = await query;
  if (error) return { data: null, error: error.message };
  return { data: (data ?? []) as Hashtag[], error: null };
}
