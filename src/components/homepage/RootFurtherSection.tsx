"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { getLocale } from "@/libs/i18n/locale";
import { homepageTranslations, type HomepageTranslations } from "@/libs/i18n/homepage-translations";
import type { Locale } from "@/libs/i18n/login-translations";

export function RootFurtherSection() {
  const [t, setT] = useState<HomepageTranslations>(homepageTranslations.vi);

  useEffect(() => {
    const locale: Locale = getLocale();
    setT(homepageTranslations[locale]);
  }, []);

  return (
    <section className="px-4 py-12 sm:px-12 sm:py-16 lg:px-[var(--spacing-page-x)] lg:py-20">
      <div className="flex flex-col gap-12 lg:gap-[60px]">
        <div className="flex flex-col gap-4">
          <Image
            src="/assets/root-text.png"
            alt="Root"
            width={800}
            height={200}
            className="w-full max-w-[600px] lg:max-w-[800px] h-auto"
          />
          <Image
            src="/assets/further-text.png"
            alt="Further"
            width={800}
            height={200}
            className="w-full max-w-[600px] lg:max-w-[800px] h-auto"
          />
        </div>
        <div className="max-w-[1152px] font-[family-name:var(--font-montserrat)] text-base leading-7 text-white/70 space-y-4">
          <p>{t.rootFurtherBody1}</p>
          <p>{t.rootFurtherBody2}</p>
        </div>
      </div>
    </section>
  );
}
