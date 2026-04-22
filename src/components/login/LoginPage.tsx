"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import { LoginButton } from "@/components/login/LoginButton";
import { AuthError } from "@/components/login/AuthError";
import { getLocale } from "@/libs/i18n/locale";
import { loginTranslations, type Locale } from "@/libs/i18n/login-translations";

interface LoginPageProps {
  error: string | null;
  next?: string;
}

export function LoginPage({ error, next }: LoginPageProps) {
  const [locale, setLocale] = useState<Locale>("vi");
  const [cookiesDisabled, setCookiesDisabled] = useState(false);

  useEffect(() => {
    setLocale(getLocale());
    if (typeof navigator !== "undefined" && !navigator.cookieEnabled) {
      setCookiesDisabled(true);
    }
  }, []);

  const t = loginTranslations[locale];
  const errorMessage = error ? t.authError : null;

  return (
    <div className="relative h-screen flex flex-col bg-[var(--color-bg-primary)] overflow-hidden">
      {/* Background artwork */}
      <Image
        src="/assets/login-bg.png"
        alt=""
        fill
        priority
        className="object-cover"
        aria-hidden="true"
        sizes="100vw"
      />

      {/* Left gradient overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(90deg, #00101A 0%, #00101A 25.41%, rgba(0, 16, 26, 0) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Bottom gradient overlay */}
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(0deg, #00101A 22.48%, rgba(0, 19, 32, 0) 51.74%)",
        }}
        aria-hidden="true"
      />

      {/* Header */}
      <Header />

      {/* Hero section — takes remaining space, pushing footer to bottom */}
      <main className="relative z-[5] flex-1 px-4 pt-12 sm:px-12 sm:pt-16 lg:px-[var(--spacing-page-x)] lg:pt-[var(--spacing-hero-top)] flex flex-col mt-20">
        <div className="flex flex-col gap-12 sm:gap-16 lg:gap-[var(--spacing-content-gap)] justify-center">
          {/* Key Visual */}
          <div>
            <Image
              src="/assets/root-further-logo.png"
              alt="Root Further - Sun Annual Awards 2025"
              width={451}
              height={200}
              priority
              sizes="(max-width: 639px) 280px, (max-width: 1023px) 350px, 451px"
              className="w-full max-w-[280px] sm:max-w-[350px] lg:max-w-[451px] h-auto object-contain"
            />
          </div>

          {/* Description + Login */}
          <div className="pl-0 sm:pl-4 flex flex-col gap-[var(--spacing-text-gap)]">
            <p className="w-full max-w-[480px] font-[family-name:var(--font-montserrat)] text-base leading-7 sm:text-xl sm:leading-10 font-bold tracking-[0.5px] text-white">
              {t.heroLine1}
              <br />
              {t.heroLine2}
            </p>

            {cookiesDisabled && (
              <div
                role="alert"
                className="max-w-[480px] px-4 py-3 bg-amber-500/10 border border-amber-500/30 rounded-[var(--radius-btn)] font-[family-name:var(--font-montserrat)] text-sm font-medium leading-5 text-amber-300"
              >
                Cookies are required for authentication. Please enable cookies in your browser settings.
              </div>
            )}

            <LoginButton
              label={t.loginButton}
              loadingLabel={t.loginButtonLoading}
              next={next}
            />

            <AuthError error={errorMessage} />
          </div>
        </div>
      </main>

      {/* Footer — stays at bottom via flex layout */}
      <Footer copyrightText={t.footerCopyright} />
    </div>
  );
}
