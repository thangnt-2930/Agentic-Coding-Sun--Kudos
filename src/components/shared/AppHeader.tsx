"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { NavLink } from "@/components/shared/NavLink";
import { NotificationBell } from "@/components/shared/NotificationBell";
import { LanguageSelector } from "@/components/shared/LanguageSelector";
import { UserAvatar } from "@/components/shared/UserAvatar";
import { getLocale } from "@/libs/i18n/locale";
import { homepageTranslations, type HomepageTranslations } from "@/libs/i18n/homepage-translations";
import type { Locale } from "@/libs/i18n/login-translations";

interface AppHeaderProps {
  activePath?: string;
}

export function AppHeader({ activePath = "/" }: AppHeaderProps) {
  const [t, setT] = useState<HomepageTranslations>(homepageTranslations.vi);

  useEffect(() => {
    const locale: Locale = getLocale();
    setT(homepageTranslations[locale]);
  }, []);

  const navLinks = [
    { href: "/", label: t.navAboutSaa },
    { href: "/awards-information", label: t.navAwardsInfo },
    { href: "/kudos", label: t.navSunKudos },
  ];

  return (
    <header className="fixed top-0 left-0 w-full h-20 px-4 sm:px-12 lg:px-[var(--spacing-header-x)] py-[var(--spacing-header-y)] bg-[var(--color-header-bg)] backdrop-blur-[8px] z-50 flex items-center justify-between">
      <Link href="/" className="shrink-0">
        <Image
          src="/assets/logo-saa.png"
          alt="Sun Annual Awards 2025"
          width={64}
          height={60}
          className="w-16 h-auto"
        />
      </Link>

      <nav role="navigation" className="hidden lg:flex items-center gap-2">
        {navLinks.map((link) => (
          <NavLink
            key={link.href}
            href={link.href}
            label={link.label}
            isActive={link.href === activePath}
          />
        ))}
      </nav>

      <div className="flex items-center gap-2">
        <NotificationBell unreadCount={0} />
        <LanguageSelector />
        <UserAvatar />
      </div>
    </header>
  );
}
