"use client";

import { useEffect, useState } from "react";
import { SectionHeader } from "@/components/homepage/SectionHeader";
import { AwardCard } from "@/components/homepage/AwardCard";
import { awardCategories } from "@/data/awards";
import { getLocale } from "@/libs/i18n/locale";
import { homepageTranslations, type HomepageTranslations } from "@/libs/i18n/homepage-translations";
import type { Locale } from "@/libs/i18n/login-translations";

export function AwardsSection() {
  const [t, setT] = useState<HomepageTranslations>(homepageTranslations.vi);

  useEffect(() => {
    const locale: Locale = getLocale();
    setT(homepageTranslations[locale]);
  }, []);

  return (
    <section className="px-4 py-12 sm:px-12 sm:py-16 lg:px-[var(--spacing-page-x)] lg:py-20">
      <SectionHeader
        caption={t.sectionAwardsCaption}
        title={t.sectionAwardsTitle}
        description={t.sectionAwardsDescription}
      />
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-[var(--spacing-card-grid-gap)]">
        {awardCategories.map((award) => (
          <AwardCard
            key={award.id}
            title={t[award.titleKey as keyof HomepageTranslations] as string}
            description={t[award.descriptionKey as keyof HomepageTranslations] as string}
            thumbnail={award.thumbnail}
            slug={award.slug}
          />
        ))}
      </div>
    </section>
  );
}
