import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/libs/supabase/middleware";
import { ensureSafePath } from "@/libs/safe-redirect";

export async function middleware(request: NextRequest) {
  const { supabase, supabaseResponse } = createClient(request);

  let user = null;
  try {
    const { data } = await supabase.auth.getUser();
    user = data.user;
  } catch {
    // Stale/invalid session (e.g. DB reset invalidated refresh token).
    // Treat as unauthenticated and let the redirect-to-login path clear the cookie.
    user = null;
  }

  const path = request.nextUrl.pathname;
  if (!user && !path.startsWith("/login") && !path.startsWith("/auth/callback")) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    // Preserve the original destination (path + search) as `next=` so OAuth
    // callback can send the user back where they wanted to go.
    const originalPathWithSearch = `${request.nextUrl.pathname}${request.nextUrl.search}`;
    const safeNext = ensureSafePath(originalPathWithSearch);
    if (safeNext && safeNext !== "/") {
      url.searchParams.set("next", safeNext);
    } else {
      url.search = "";
    }
    const redirect = NextResponse.redirect(url);
    // Clear Supabase auth cookies so the stale token doesn't keep failing.
    for (const cookie of request.cookies.getAll()) {
      if (cookie.name.startsWith("sb-") && cookie.name.endsWith("-auth-token")) {
        redirect.cookies.set(cookie.name, "", { maxAge: 0, path: "/" });
      }
    }
    return redirect;
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|favicon.svg|assets/|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
