"use client";

import { useState } from "react";
import { createClient } from "@/libs/supabase/client";
import { GoogleIcon } from "@/components/icons/GoogleIcon";
import { SpinnerIcon } from "@/components/icons/SpinnerIcon";
import type { LoginState } from "@/types/auth";

interface LoginButtonProps {
  label?: string;
  loadingLabel?: string;
  next?: string;
}

export function LoginButton({
  label = "LOGIN With Google",
  loadingLabel = "Logging in...",
  next,
}: LoginButtonProps) {
  const [state, setState] = useState<LoginState>("idle");

  const handleLogin = async () => {
    if (state === "loading") return;

    setState("loading");

    const supabase = createClient();
    const callbackUrl = new URL("/auth/callback", window.location.origin);
    if (next) {
      callbackUrl.searchParams.set("next", next);
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: callbackUrl.toString(),
      },
    });

    if (error) {
      setState("error");
    }
  };

  const isLoading = state === "loading";

  return (
    <button
      type="button"
      onClick={handleLogin}
      disabled={isLoading}
      aria-label="Login with Google"
      aria-busy={isLoading}
      aria-disabled={isLoading}
      className="w-full max-w-[305px] h-[60px] bg-[var(--color-btn-login-bg)] rounded-[var(--radius-btn)] px-6 py-4 flex items-center gap-2 cursor-pointer font-[family-name:var(--font-montserrat)] text-[22px] font-bold leading-7 text-[var(--color-btn-login-text)] transition-all duration-150 ease-in-out hover:bg-[var(--color-btn-login-bg-hover)] hover:shadow-[0_4px_12px_rgba(255,234,158,0.3)] hover:-translate-y-px active:scale-[0.98] active:bg-[var(--color-btn-login-bg-active)] focus-visible:outline-2 focus-visible:outline-[var(--color-btn-login-bg)] focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:pointer-events-none disabled:hover:translate-y-0 disabled:hover:shadow-none"
    >
      <span>{isLoading ? loadingLabel : label}</span>
      {isLoading ? <SpinnerIcon /> : <GoogleIcon />}
    </button>
  );
}
