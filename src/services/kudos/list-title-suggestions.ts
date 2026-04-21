import { createClient } from "@/libs/supabase/server";
import type { ListTitlesInput } from "./schemas";
import type { TitleSuggestion } from "@/types/send-kudos";

export async function listTitleSuggestions(
  input: ListTitlesInput,
): Promise<{ data: TitleSuggestion[] | null; error: string | null }> {
  const supabase = await createClient();

  let query = supabase
    .from("kudos")
    .select("title, created_at")
    .order("created_at", { ascending: false })
    .limit(200);

  if (input.search && input.search.length > 0) {
    const pattern = `${input.search.replace(/[%_]/g, "\\$&")}%`;
    query = query.ilike("title", pattern);
  }

  const { data, error } = await query;

  if (error) {
    return { data: null, error: error.message };
  }

  const counts = new Map<string, number>();
  for (const row of data ?? []) {
    const title = (row.title as string)?.trim();
    if (!title) continue;
    counts.set(title, (counts.get(title) ?? 0) + 1);
  }

  const suggestions: TitleSuggestion[] = Array.from(counts.entries())
    .map(([title, usageCount]) => ({ title, usageCount }))
    .sort((a, b) => b.usageCount - a.usageCount)
    .slice(0, input.limit);

  return { data: suggestions, error: null };
}
