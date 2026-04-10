"use client";

import { useEffect, useState } from "react";
import { AppHeader } from "@/components/shared/AppHeader";
import { AppFooter } from "@/components/shared/AppFooter";
import { AwardsHero } from "@/components/awards/AwardsHero";
import { AwardsSidebar } from "@/components/awards/AwardsSidebar";
import { AwardDetailCard } from "@/components/awards/AwardDetailCard";
import { KudosSection } from "@/components/homepage/KudosSection";
import { WidgetButton } from "@/components/homepage/WidgetButton";
import { awardCategories } from "@/data/awards";
import { getLocale } from "@/libs/i18n/locale";
import { homepageTranslations, type HomepageTranslations } from "@/libs/i18n/homepage-translations";
import { awardsTranslations, type AwardsTranslations } from "@/libs/i18n/awards-translations";
import type { Locale } from "@/libs/i18n/login-translations";

export default function AwardsInformationPage() {
  const [ht, setHt] = useState<HomepageTranslations>(homepageTranslations.vi);
  const [at, setAt] = useState<AwardsTranslations>(awardsTranslations.vi);

  useEffect(() => {
    const locale: Locale = getLocale();
    setHt(homepageTranslations[locale]);
    setAt(awardsTranslations[locale]);
  }, []);

  const labels: Record<string, string> = {};
  awardCategories.forEach((award) => {
    labels[award.titleKey] = ht[award.titleKey as keyof HomepageTranslations] as string;
  });

  return (
    <div className="relative min-h-screen bg-[var(--color-bg-primary)]">
      <AppHeader activePath="/awards-information" />

      <AwardsHero />

      {/* Section Title — above the two-column layout */}
      <div className="px-4 pt-12 pb-6 sm:px-12 sm:pt-16 sm:pb-8 lg:px-[var(--spacing-page-x)] lg:pt-20 lg:pb-10">
        <div className="flex flex-col gap-4">
          <span className="font-[family-name:var(--font-montserrat)] text-base font-semibold text-white/50 uppercase tracking-[2px]">
            {at.sectionCaption}
          </span>
          <div className="w-20 h-0.5 bg-[var(--color-accent-gold)]" />
          <h1 className="font-[family-name:var(--font-montserrat)] text-[28px] sm:text-[32px] lg:text-[40px] font-bold leading-tight lg:leading-[52px] text-[var(--color-accent-gold)]">
            {at.sectionTitle}
          </h1>
        </div>
      </div>

      {/* Two-column layout — sidebar + award cards, below the title */}
      <div className="px-4 pb-12 sm:px-12 sm:pb-16 lg:px-[var(--spacing-page-x)] lg:pb-20">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          <AwardsSidebar awards={awardCategories} labels={labels} />

          <div className="flex-1 flex flex-col">
            {awardCategories.map((award, index) => (
              <div key={award.id}>
                {index > 0 && (
                  <hr className="border-0 h-px bg-[var(--color-accent-gold)]/15" />
                )}
                <AwardDetailCard
                  award={award}
                  title={ht[award.titleKey as keyof HomepageTranslations] as string}
                  description={
                    award.fullDescriptionKey
                      ? (at[award.fullDescriptionKey as keyof AwardsTranslations] as string)
                      : (ht[award.descriptionKey as keyof HomepageTranslations] as string)
                  }
                  prizeCountLabel={at.prizeCountLabel}
                  prizeValueLabel={at.prizeValueLabel}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="py-12 lg:py-20">
        <KudosSection />
      </div>

      <WidgetButton />
      <AppFooter />
    </div>
  );
}
