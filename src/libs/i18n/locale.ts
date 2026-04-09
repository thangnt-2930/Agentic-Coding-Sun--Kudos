import type { Locale } from "@/libs/i18n/login-translations";

const COOKIE_NAME = "locale";
const DEFAULT_LOCALE: Locale = "vi";
const MAX_AGE_SECONDS = 365 * 24 * 60 * 60; // 1 year

export function getLocale(): Locale {
  if (typeof document === "undefined") return DEFAULT_LOCALE;

  const match = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_NAME}=([^;]*)`));
  const value = match?.[1];

  if (value === "en" || value === "vi") return value;
  return DEFAULT_LOCALE;
}

export function setLocale(locale: Locale): void {
  if (typeof document === "undefined") return;

  document.cookie = `${COOKIE_NAME}=${locale}; path=/; max-age=${MAX_AGE_SECONDS}; SameSite=Lax`;
}
