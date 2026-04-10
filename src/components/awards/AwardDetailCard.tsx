import Image from "next/image";
import { PrizeInfo } from "@/components/awards/PrizeInfo";
import type { AwardCategory } from "@/data/awards";

interface AwardDetailCardProps {
  award: AwardCategory;
  title: string;
  description: string;
  prizeCountLabel?: string;
  prizeValueLabel?: string;
}

export function AwardDetailCard({ award, title, description, prizeCountLabel, prizeValueLabel }: AwardDetailCardProps) {
  return (
    <section
      id={award.slug}
      className="flex flex-col lg:flex-row gap-6 lg:gap-10 py-8 lg:py-10 scroll-mt-[100px]"
      aria-label={title}
    >
      {/* Award Image with gold border frame */}
      <div className="w-full max-w-[280px] lg:max-w-none lg:w-[336px] aspect-square shrink-0 relative mx-auto lg:mx-0 rounded-[var(--radius-card-image)] border border-[var(--color-accent-gold)] overflow-hidden"
        style={{
          boxShadow: "0 4px 4px 0 rgba(0,0,0,0.25), 0 0 6px 0 #FAE287",
        }}
      >
        {/* Glow background */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: "radial-gradient(circle, rgba(255, 234, 158, 0.15) 0%, rgba(0,16,26,0.8) 70%)",
          }}
          aria-hidden="true"
        />
        {/* Award icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <Image
            src={award.thumbnail}
            alt={title}
            width={280}
            height={280}
            loading="lazy"
            className="relative z-[2] w-[180px] h-[180px] lg:w-[240px] lg:h-[240px] object-contain"
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col gap-4 lg:gap-5 lg:pt-5">
        <h3 className="font-[family-name:var(--font-montserrat)] text-xl lg:text-2xl font-bold text-white">
          {title}
        </h3>
        <p className="font-[family-name:var(--font-montserrat)] text-base leading-7 text-white/70">
          {description}
        </p>
        {award.prizeCount && award.prizeValue && (
          <PrizeInfo
            prizeCount={award.prizeCount}
            prizeUnit={award.prizeUnit ?? ""}
            prizeValue={award.prizeValue}
            prizeCountLabel={prizeCountLabel}
            prizeValueLabel={prizeValueLabel}
          />
        )}
      </div>
    </section>
  );
}
