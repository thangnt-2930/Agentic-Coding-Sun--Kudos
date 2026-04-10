"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { CTAButton } from "@/components/homepage/CTAButton";
import { getLocale } from "@/libs/i18n/locale";
import { homepageTranslations, type HomepageTranslations } from "@/libs/i18n/homepage-translations";
import type { Locale } from "@/libs/i18n/login-translations";

export function KudosSection() {
  const [t, setT] = useState<HomepageTranslations>(homepageTranslations.vi);

  useEffect(() => {
    const locale: Locale = getLocale();
    setT(homepageTranslations[locale]);
  }, []);

  return (
    <section className="mx-4 sm:mx-12 lg:mx-[var(--spacing-page-x)] rounded-xl overflow-hidden relative">
      <Image
        src="/assets/kudos-bg.png"
        alt=""
        fill
        loading="lazy"
        className="object-cover"
        aria-hidden="true"
      />

      <div className="relative z-[2] flex flex-col lg:flex-row items-start lg:items-center justify-between p-6 sm:p-10 lg:p-[var(--spacing-kudos-y)_var(--spacing-kudos-x)]">
        <div className="flex flex-col gap-4 max-w-full lg:max-w-[60%]">
          <span className="font-[family-name:var(--font-montserrat)] text-base font-semibold text-white/50 uppercase tracking-[2px]">
            {t.kudosLabel}
          </span>
          <h2 className="font-[family-name:var(--font-montserrat)] text-2xl sm:text-[32px] lg:text-[40px] font-bold leading-tight lg:leading-[52px] text-white">
            {t.kudosTitle}
          </h2>
          <p className="font-[family-name:var(--font-montserrat)] text-base leading-7 text-white/70">
            {t.kudosDescription}
          </p>
          <div className="mt-2">
            <CTAButton variant="filled" href="/kudos" label={t.kudosButton} />
          </div>
        </div>

        <div className="hidden lg:block">
          <Image
            src="/assets/kudos-logo.svg"
            alt="Sun* Kudos"
            width={200}
            height={200}
            loading="lazy"
            className="w-[200px] h-auto"
          />
        </div>
      </div>
    </section>
  );
}
