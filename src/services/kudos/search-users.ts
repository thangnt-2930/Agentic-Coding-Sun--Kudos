import { createClient } from "@/libs/supabase/server";
import type { UserSummary } from "@/types/live-board";
import type { SearchUsersInput } from "./schemas";

export async function searchUsers(
  input: SearchUsersInput,
  excludeUserId: string,
): Promise<{ data: UserSummary[] | null; error: string | null }> {
  const supabase = await createClient();

  const pattern = `%${input.q.replace(/[%_]/g, "\\$&")}%`;

  const { data, error } = await supabase
    .from("profiles")
    .select("id, name, email, avatar_url, department, star_count, hero_title")
    .or(`name.ilike.${pattern},email.ilike.${pattern}`)
    .neq("id", excludeUserId)
    .order("name")
    .limit(input.limit);

  if (error) {
    return { data: null, error: error.message };
  }

  const users: UserSummary[] = (data ?? []).map((row) => ({
    id: row.id as string,
    name: row.name as string,
    avatarUrl: (row.avatar_url as string) ?? "",
    department: (row.department as string) ?? "",
    starCount: (row.star_count as number) ?? 0,
    heroTitle: (row.hero_title as string) || null,
  }));

  return { data: users, error: null };
}
