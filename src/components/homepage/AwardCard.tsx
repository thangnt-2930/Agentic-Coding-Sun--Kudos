import Image from "next/image";
import Link from "next/link";
import { ArrowUpIcon } from "@/components/icons/ArrowUpIcon";

interface AwardCardProps {
  title: string;
  description: string;
  thumbnail: string;
  slug: string;
}

export function AwardCard({ title, description, thumbnail, slug }: AwardCardProps) {
  return (
    <article
      className="bg-[var(--color-card-bg)]/80 border border-[var(--color-card-border)] rounded-[var(--radius-card)] overflow-hidden flex flex-col cursor-pointer hover:-translate-y-1 hover:shadow-[var(--shadow-card-glow)] hover:border-[var(--color-accent-gold)]/30 transition-all duration-200"
      aria-label={title}
    >
      <Link href={`/awards-information#${slug}`} className="flex flex-col h-full">
        {/* Thumbnail */}
        <div className="relative w-full aspect-square overflow-hidden">
          <Image
            src="/assets/award-bg.png"
            alt=""
            fill
            className="object-cover"
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Image
              src={thumbnail}
              alt={title}
              width={200}
              height={200}
              loading="lazy"
              className="w-3/4 h-3/4 object-contain"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-2 px-[var(--spacing-card-inner-x)] py-[var(--spacing-card-inner-y)] flex-1">
          <h3 className="font-[family-name:var(--font-montserrat)] text-lg sm:text-xl font-bold text-white">
            {title}
          </h3>
          <p
            className="font-[family-name:var(--font-montserrat)] text-sm text-white/70 leading-[22px] line-clamp-2"
            title={description}
          >
            {description}
          </p>
          <div className="mt-auto pt-2 flex items-center gap-1 font-[family-name:var(--font-montserrat)] text-sm font-semibold text-[var(--color-accent-gold)]">
            <span>Chi tiết</span>
            <ArrowUpIcon className="w-4 h-4 rotate-45" />
          </div>
        </div>
      </Link>
    </article>
  );
}
