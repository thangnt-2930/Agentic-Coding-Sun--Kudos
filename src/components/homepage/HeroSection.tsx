"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useCountdown } from "@/hooks/use-countdown";
import { CountdownTimer } from "@/components/countdown/CountdownTimer";
import { EventInfo } from "@/components/homepage/EventInfo";
import { CTAButton } from "@/components/homepage/CTAButton";
import { getLocale } from "@/libs/i18n/locale";
import { homepageTranslations, type HomepageTranslations } from "@/libs/i18n/homepage-translations";
import type { Locale } from "@/libs/i18n/login-translations";

export function HeroSection() {
  const eventStartDate = process.env.NEXT_PUBLIC_EVENT_START_DATE;
  const { days, hours, minutes, seconds, isExpired, isMissing } =
    useCountdown(eventStartDate);
  const [t, setT] = useState<HomepageTranslations>(homepageTranslations.vi);

  useEffect(() => {
    const locale: Locale = getLocale();
    setT(homepageTranslations[locale]);
  }, []);

  const showCountdown = !isMissing;
  const showComingSoon = showCountdown && !isExpired;

  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden">
      <Image
        src="/assets/hero-bg.png"
        alt=""
        fill
        priority
        className="object-cover"
        aria-hidden="true"
        sizes="100vw"
      />

      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(18deg, #00101A 15.48%, rgba(0, 18, 29, 0.46) 52.13%, rgba(0, 19, 32, 0.00) 63.41%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-[5] px-4 pb-12 sm:px-12 sm:pb-16 lg:px-[var(--spacing-page-x)] lg:pb-[var(--spacing-hero-bottom)] pt-28 flex flex-col gap-8">
        <Image
          src="/assets/root-further-logo.png"
          alt="Root Further - Sun Annual Awards 2025"
          width={451}
          height={200}
          priority
          className="w-full max-w-[280px] sm:max-w-[350px] lg:max-w-[451px] h-auto object-contain"
        />

        {showCountdown && (
          <div className="flex flex-col gap-3">
            {showComingSoon && (
              <p className="font-[family-name:var(--font-montserrat)] text-lg sm:text-xl font-bold text-white">
                {t.comingSoon}
              </p>
            )}
            <CountdownTimer
              days={days}
              hours={hours}
              minutes={minutes}
              seconds={seconds}
              size="small"
              showSeconds={false}
            />
          </div>
        )}

        <EventInfo
          timeLabel={t.eventTimeLabel}
          timeValue={t.eventTimeValue}
          locationLabel={t.eventLocationLabel}
          locationValue={t.eventLocationValue}
          broadcastNote={t.eventBroadcastNote}
        />

        <div className="flex flex-col sm:flex-row gap-4">
          <CTAButton
            variant="filled"
            href="/awards-information"
            label={t.ctaAboutAwards}
          />
          <CTAButton
            variant="outline"
            href="/kudos"
            label={t.ctaAboutKudos}
          />
        </div>
      </div>
    </section>
  );
}
