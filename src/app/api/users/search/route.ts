import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/libs/supabase/server";
import { searchUsers } from "@/services/kudos/search-users";
import { searchUsersSchema } from "@/services/kudos/schemas";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const sp = request.nextUrl.searchParams;
  const parsed = searchUsersSchema.safeParse({
    q: sp.get("q") ?? "",
    limit: sp.get("limit") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const result = await searchUsers(parsed.data, user.id);
  if (result.error) {
    return NextResponse.json({ error: result.error }, { status: 500 });
  }

  return NextResponse.json({ data: result.data });
}
