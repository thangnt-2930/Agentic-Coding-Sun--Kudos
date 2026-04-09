"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronDownIcon } from "@/components/icons/ChevronDownIcon";
import { getLocale, setLocale } from "@/libs/i18n/locale";
import type { Locale } from "@/libs/i18n/login-translations";

const localeConfig: Record<Locale, { flag: string; label: string; alt: string }> = {
  vi: { flag: "/assets/flag-vn.svg", label: "VN", alt: "Vietnam flag" },
  en: { flag: "/assets/flag-vn.svg", label: "EN", alt: "English" },
};

export function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [locale, setCurrentLocale] = useState<Locale>("vi");

  useEffect(() => {
    setCurrentLocale(getLocale());
  }, []);

  const handleToggleLocale = () => {
    if (isOpen) {
      const newLocale: Locale = locale === "vi" ? "en" : "vi";
      setLocale(newLocale);
      setCurrentLocale(newLocale);
      setIsOpen(false);
      window.location.reload();
    } else {
      setIsOpen(true);
    }
  };

  const config = localeConfig[locale];

  return (
    <button
      type="button"
      role="button"
      aria-haspopup="listbox"
      aria-expanded={isOpen}
      aria-label="Select language"
      onClick={handleToggleLocale}
      className="flex items-center gap-0.5 p-4 rounded-[var(--radius-lang-btn)] cursor-pointer transition-colors duration-150 ease-in-out bg-transparent hover:bg-white/10 focus:outline-2 focus:outline-white/50 focus:outline-offset-2"
    >
      <div className="flex items-center gap-1">
        <Image
          src={config.flag}
          alt={config.alt}
          width={24}
          height={24}
        />
        <span className="font-[family-name:var(--font-montserrat)] text-base font-bold leading-6 text-white tracking-[0.15px]">
          {config.label}
        </span>
      </div>
      <ChevronDownIcon
        className={isOpen ? "rotate-180 text-white" : "text-white"}
      />
    </button>
  );
}
