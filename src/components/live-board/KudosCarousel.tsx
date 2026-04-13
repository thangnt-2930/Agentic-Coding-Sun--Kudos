"use client";

import { ChevronLeftIcon } from "@/components/icons/ChevronLeftIcon";
import { ChevronRightIcon } from "@/components/icons/ChevronRightIcon";
import { HighlightKudoCard } from "./HighlightKudoCard";
import type { KudosPost } from "@/types/live-board";

interface KudosCarouselProps {
  kudos: KudosPost[];
  currentIndex: number;
  onPrev: () => void;
  onNext: () => void;
  isFirst: boolean;
  isLast: boolean;
  touchHandlers: {
    onTouchStart: (e: React.TouchEvent) => void;
    onTouchMove: (e: React.TouchEvent) => void;
    onTouchEnd: () => void;
  };
}

export function KudosCarousel({
  kudos,
  currentIndex,
  onPrev,
  onNext,
  isFirst,
  isLast,
  touchHandlers,
}: KudosCarouselProps) {
  if (kudos.length === 0) return null;

  return (
    <div
      className="relative"
      role="region"
      aria-label="Highlight Kudos"
      aria-roledescription="carousel"
      style={{ touchAction: "pan-y" }}
      {...touchHandlers}
    >
      {/* Inline left arrow */}
      <button
        type="button"
        onClick={onPrev}
        disabled={isFirst}
        aria-label="Previous kudos"
        className="
          absolute left-0 top-1/2 -translate-y-1/2 z-10
          w-8 h-8 flex items-center justify-center rounded
          text-white transition-all duration-150
          hover:bg-white/[0.08]
          disabled:opacity-30 disabled:cursor-not-allowed disabled:pointer-events-none
          hidden sm:flex
        "
      >
        <ChevronLeftIcon />
      </button>

      {/* Carousel viewport */}
      <div className="overflow-hidden px-0 sm:px-12">
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {kudos.map((k, i) => (
            <div
              key={k.id}
              className="w-full shrink-0"
              role="group"
              aria-label={`Kudo ${i + 1} of ${kudos.length}`}
            >
              <HighlightKudoCard kudos={k} />
            </div>
          ))}
        </div>
      </div>

      {/* Inline right arrow */}
      <button
        type="button"
        onClick={onNext}
        disabled={isLast}
        aria-label="Next kudos"
        className="
          absolute right-0 top-1/2 -translate-y-1/2 z-10
          w-8 h-8 flex items-center justify-center rounded
          text-white transition-all duration-150
          hover:bg-white/[0.08]
          disabled:opacity-30 disabled:cursor-not-allowed disabled:pointer-events-none
          hidden sm:flex
        "
      >
        <ChevronRightIcon />
      </button>
    </div>
  );
}
