"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useCountdown } from "@/hooks/use-countdown";
import { CountdownTimer } from "@/components/countdown/CountdownTimer";

export default function CountdownPage() {
  const router = useRouter();
  const eventStartDate = process.env.NEXT_PUBLIC_EVENT_START_DATE;
  const { days, hours, minutes, seconds, isExpired, isMissing } = useCountdown(eventStartDate);

  useEffect(() => {
    if (isExpired) {
      router.push("/");
    }
  }, [isExpired, router]);

  return (
    <div className="relative h-screen flex flex-col bg-[var(--color-bg-primary)] overflow-hidden">
      {/* Background artwork */}
      <Image
        src="/assets/countdown-bg.png"
        alt=""
        fill
        priority
        className="object-cover"
        aria-hidden="true"
        sizes="100vw"
      />

      {/* Gradient overlay (18deg angle) */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(18deg, #00101A 15.48%, rgba(0, 18, 29, 0.46) 52.13%, rgba(0, 19, 32, 0.00) 63.41%)",
        }}
        aria-hidden="true"
      />

      {/* Content area */}
      <main className="relative z-[5] flex-1 flex flex-col items-center justify-center px-4 py-12 sm:px-12 sm:py-16 lg:px-[var(--spacing-page-x)] lg:py-[var(--spacing-page-y)]">
        {isMissing ? (
          <h1 className="font-[family-name:var(--font-montserrat)] text-xl sm:text-[28px] lg:text-4xl font-bold italic leading-7 sm:leading-9 lg:leading-[48px] text-white text-center">
            Coming Soon
          </h1>
        ) : (
          <div className="flex flex-col items-center gap-4 sm:gap-6">
            <h1 className="font-[family-name:var(--font-montserrat)] text-xl sm:text-[28px] lg:text-4xl font-bold italic leading-7 sm:leading-9 lg:leading-[48px] text-white text-center">
              Sự kiện sẽ bắt đầu sau
            </h1>
            <CountdownTimer days={days} hours={hours} minutes={minutes} seconds={seconds} />
          </div>
        )}
      </main>
    </div>
  );
}
