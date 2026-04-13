import { NextResponse } from "next/server";
import { createClient } from "@/libs/supabase/server";
import { getGiftRecipients } from "@/services/kudos/stats-service";

export async function GET() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await getGiftRecipients();
  if (result.error) {
    return NextResponse.json({ error: result.error }, { status: 500 });
  }

  return NextResponse.json(result.data);
}
