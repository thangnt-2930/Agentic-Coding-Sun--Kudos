import { NextResponse } from "next/server";
import { createClient } from "@/libs/supabase/server";
import { ensureSafePath } from "@/libs/safe-redirect";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = ensureSafePath(searchParams.get("next")) ?? "/";

  if (!code) {
    const url = new URL("/login", origin);
    url.searchParams.set("error", "auth_callback_error");
    if (next !== "/") url.searchParams.set("next", next);
    return NextResponse.redirect(url);
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    const url = new URL("/login", origin);
    url.searchParams.set("error", "auth_callback_error");
    if (next !== "/") url.searchParams.set("next", next);
    return NextResponse.redirect(url);
  }

  return NextResponse.redirect(`${origin}${next}`);
}
