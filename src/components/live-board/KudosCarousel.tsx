"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeftIcon } from "@/components/icons/ChevronLeftIcon";
import { ChevronRightIcon } from "@/components/icons/ChevronRightIcon";
import { HighlightKudoCard } from "./HighlightKudoCard";
import type { KudosPost } from "@/types/live-board";

interface KudosCarouselProps {
  kudos: KudosPost[];
  currentIndex: number;
  visualIndex?: number;
  isAnimating?: boolean;
  loop?: boolean;
  onPrev: () => void;
  onNext: () => void;
  isFirst: boolean;
  isLast: boolean;
  touchHandlers: {
    onTouchStart: (e: React.TouchEvent) => void;
    onTouchMove: (e: React.TouchEvent) => void;
    onTouchEnd: () => void;
  };
  isLiked?: (id: string) => boolean;
  heartCount?: (id: string) => number;
  isHeartDisabled?: (id: string) => boolean;
  onHeartToggle?: (id: string) => void;
  onCopyLink?: (id: string) => void;
  copyLinkLabel?: string;
  viewDetailsLabel?: string;
  onViewDetails?: (id: string) => void;
  /** Auto-advance interval in ms. 0 disables. Default 10000 (10s). */
  autoAdvanceMs?: number;
}

// Desktop: each card takes ~66.67% of container (2/3). This produces the ratio
// 25 : 100 : 25 for [prev-peek : center card : next-peek], where "100" is one
// full card width. Each peek shows the outer 25% (a quarter) of the adjacent card.
const DESKTOP_CARD_WIDTH_PERCENT = 200 / 3;

export function KudosCarousel({
  kudos,
  currentIndex,
  visualIndex,
  isAnimating = true,
  loop = false,
  onPrev,
  onNext,
  isFirst,
  isLast,
  touchHandlers,
  isLiked,
  heartCount,
  isHeartDisabled,
  onHeartToggle,
  onCopyLink,
  copyLinkLabel,
  viewDetailsLabel,
  onViewDetails,
  autoAdvanceMs = 10000,
}: KudosCarouselProps) {
  const [isPaused, setIsPaused] = useState(false);
  const onNextRef = useRef(onNext);

  // Keep the latest onNext without re-triggering the interval effect each render.
  useEffect(() => {
    onNextRef.current = onNext;
  }, [onNext]);

  // Auto-advance: advance every `autoAdvanceMs` when not paused (hover / focus / off-screen handled).
  useEffect(() => {
    if (autoAdvanceMs <= 0) return;
    if (isPaused) return;
    if (kudos.length < 2) return; // nothing to advance through
    const id = setInterval(() => {
      onNextRef.current();
    }, autoAdvanceMs);
    return () => clearInterval(id);
  }, [autoAdvanceMs, isPaused, kudos.length]);

  // Pause when the page/tab is hidden — no point advancing in the background.
  useEffect(() => {
    if (typeof document === "undefined") return;
    const onVisibilityChange = () => {
      setIsPaused((prev) => (document.hidden ? true : prev && !document.hidden ? false : prev));
    };
    // simpler: set paused = document.hidden
    const sync = () => setIsPaused(document.hidden);
    document.addEventListener("visibilitychange", sync);
    onVisibilityChange(); // no-op guard against unused
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  if (kudos.length === 0) return null;

  const cardW = DESKTOP_CARD_WIDTH_PERCENT;
  const N = kudos.length;

  // In loop mode we render an extended track: [clone_last, ...kudos, clone_first].
  // The flex track itself is 100% of its parent (flex containers don't auto-size
  // to their overflowing children), so translateX(%) is relative to container width.
  // To center slot `centerSlot`: its natural left is `centerSlot * cardW%` of container,
  // and we want that to land at `(100 - cardW) / 2 %`. So translate by the delta.
  const centerSlot = loop ? (visualIndex ?? currentIndex + 1) : currentIndex;
  const translatePercent = (100 - cardW) / 2 - centerSlot * cardW;

  const renderedKudos = loop
    ? [kudos[N - 1], ...kudos, kudos[0]]
    : kudos;

  const renderCard = (k: KudosPost, slotIdx: number, logicalIdx: number) => (
    <div
      key={`${k.id}-slot-${slotIdx}`}
      className="shrink-0 px-3"
      style={{ width: `${cardW}%` }}
      role="group"
      aria-label={`Kudo ${logicalIdx + 1} of ${N}`}
      aria-hidden={slotIdx !== centerSlot}
    >
      <HighlightKudoCard
        kudos={k}
        liked={isLiked?.(k.id)}
        heartCount={heartCount?.(k.id)}
        heartDisabled={isHeartDisabled?.(k.id)}
        onHeartToggle={onHeartToggle ? () => onHeartToggle(k.id) : undefined}
        onCopyLink={onCopyLink ? () => onCopyLink(k.id) : undefined}
        copyLinkLabel={copyLinkLabel}
        viewDetailsLabel={viewDetailsLabel}
        onViewDetails={onViewDetails ? () => onViewDetails(k.id) : undefined}
      />
    </div>
  );

  const transitionClass = isAnimating
    ? "transition-transform duration-300 ease-out"
    : "";

  const navButtonClass = `
    absolute top-1/2 -translate-y-1/2 z-30
    w-12 h-12 flex items-center justify-center rounded-full
    bg-[var(--color-card-bg-cream)] text-[var(--color-bg-primary)]
    shadow-[0_6px_20px_rgba(0,0,0,0.35)]
    border border-[var(--color-accent-gold)]/40
    transition-all duration-200 cursor-pointer
    hover:bg-[var(--color-accent-gold)] hover:scale-110 hover:shadow-[0_8px_24px_rgba(255,234,158,0.4)]
    active:scale-95
    focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-gold)]
    disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none
    hidden sm:flex
  `;

  return (
    <div
      className="relative"
      role="region"
      aria-label="Highlight Kudos"
      aria-roledescription="carousel"
      style={{ touchAction: "pan-y" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      {...touchHandlers}
    >
      {/* Previous arrow (circular pill, shadow, gold hover) */}
      <button
        type="button"
        onClick={onPrev}
        disabled={!loop && isFirst}
        aria-label="Previous kudos"
        className={`left-2 lg:left-6 ${navButtonClass}`}
      >
        <ChevronLeftIcon />
      </button>

      {/* Carousel viewport */}
      <div className="relative overflow-hidden">
        {/* Left fade overlay (vignette) — only desktop since mobile shows full-width cards */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 z-20 w-24 lg:w-32"
          style={{
            background:
              "linear-gradient(90deg, var(--color-bg-primary) 0%, rgba(0,16,26,0.75) 40%, rgba(0,16,26,0) 100%)",
          }}
        />

        {/* Right fade overlay */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 z-20 w-24 lg:w-32"
          style={{
            background:
              "linear-gradient(270deg, var(--color-bg-primary) 0%, rgba(0,16,26,0.75) 40%, rgba(0,16,26,0) 100%)",
          }}
        />

        {/* Mobile: single full-width card, simple indexing (no loop clones) */}
        <div
          className="flex transition-transform duration-300 ease-out sm:hidden"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {kudos.map((k, i) => (
            <div
              key={k.id}
              className="w-full shrink-0"
              role="group"
              aria-label={`Kudo ${i + 1} of ${N}`}
            >
              <HighlightKudoCard
                kudos={k}
                liked={isLiked?.(k.id)}
                heartCount={heartCount?.(k.id)}
                heartDisabled={isHeartDisabled?.(k.id)}
                onHeartToggle={onHeartToggle ? () => onHeartToggle(k.id) : undefined}
                onCopyLink={onCopyLink ? () => onCopyLink(k.id) : undefined}
                copyLinkLabel={copyLinkLabel}
                viewDetailsLabel={viewDetailsLabel}
                onViewDetails={onViewDetails ? () => onViewDetails(k.id) : undefined}
              />
            </div>
          ))}
        </div>

        {/* Desktop: 70%-width cards, extended track with clones when loop=true */}
        <div
          className={`hidden sm:flex ${transitionClass}`}
          style={{ transform: `translateX(${translatePercent}%)` }}
        >
          {renderedKudos.map((k, slotIdx) => {
            // Map track slot back to the logical index of the real item it represents.
            const logicalIdx = loop
              ? slotIdx === 0
                ? N - 1
                : slotIdx === N + 1
                  ? 0
                  : slotIdx - 1
              : slotIdx;
            return renderCard(k, slotIdx, logicalIdx);
          })}
        </div>
      </div>

      {/* Next arrow */}
      <button
        type="button"
        onClick={onNext}
        disabled={!loop && isLast}
        aria-label="Next kudos"
        className={`right-2 lg:right-6 ${navButtonClass}`}
      >
        <ChevronRightIcon />
      </button>
    </div>
  );
}
