"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getLocale } from "@/libs/i18n/locale";
import { homepageTranslations, type HomepageTranslations } from "@/libs/i18n/homepage-translations";
import type { Locale } from "@/libs/i18n/login-translations";

export function AppFooter() {
  const [t, setT] = useState<HomepageTranslations>(homepageTranslations.vi);

  useEffect(() => {
    const locale: Locale = getLocale();
    setT(homepageTranslations[locale]);
  }, []);

  const footerLinks = [
    { href: "/", label: t.navAboutSaa },
    { href: "/awards-information", label: t.navAwardsInfo },
    { href: "/kudos", label: t.navSunKudos },
    { href: "/standards", label: t.navStandards },
  ];

  return (
    <footer
      role="contentinfo"
      className="w-full px-4 py-6 sm:px-12 sm:py-8 lg:px-[var(--spacing-page-x)] lg:py-[var(--spacing-footer-y)] border-t border-[var(--color-divider)] flex flex-col sm:flex-row items-center justify-between gap-4"
    >
      <Link href="/" className="shrink-0">
        <Image
          src="/assets/logo-saa.png"
          alt="Sun Annual Awards 2025"
          width={69}
          height={64}
          className="w-[69px] h-auto"
        />
      </Link>

      <nav role="navigation" className="flex flex-wrap items-center gap-4 sm:gap-8">
        {footerLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="font-[family-name:var(--font-montserrat)] text-sm font-semibold text-white/70 hover:text-white transition-colors duration-150"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <span className="font-[family-name:var(--font-montserrat-alt)] text-base font-bold text-white whitespace-nowrap">
        {t.footerCopyright}
      </span>
    </footer>
  );
}
