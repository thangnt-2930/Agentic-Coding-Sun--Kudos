import { NextResponse } from "next/server";
import { createClient } from "@/libs/supabase/server";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id: profileId } = await params;

  const { data, error } = await supabase
    .from("profiles")
    .select("id, name, avatar_url, department, star_count, hero_title")
    .eq("id", profileId)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }

  return NextResponse.json({
    id: data.id,
    name: data.name,
    avatarUrl: data.avatar_url,
    department: data.department,
    starCount: data.star_count,
    heroTitle: data.hero_title,
  });
}
