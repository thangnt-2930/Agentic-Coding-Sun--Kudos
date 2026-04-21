import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/libs/supabase/server";
import { listTitleSuggestions } from "@/services/kudos/list-title-suggestions";
import { listTitlesSchema } from "@/services/kudos/schemas";

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const sp = request.nextUrl.searchParams;
  const parsed = listTitlesSchema.safeParse({
    search: sp.get("search") ?? undefined,
    limit: sp.get("limit") ?? undefined,
  });

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const result = await listTitleSuggestions(parsed.data);
  if (result.error) {
    return NextResponse.json({ error: result.error }, { status: 500 });
  }

  return NextResponse.json({ data: result.data });
}
