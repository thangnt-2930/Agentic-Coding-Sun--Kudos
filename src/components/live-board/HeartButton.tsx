"use client";

import { HeartIcon } from "@/components/icons/HeartIcon";

interface HeartButtonProps {
  liked: boolean;
  count: number;
  onToggle: () => void;
}

export function HeartButton({ liked, count, onToggle }: HeartButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label="Like"
      aria-pressed={liked}
      className={`
        flex items-center gap-1 px-2 py-1 rounded
        font-[family-name:var(--font-montserrat)] text-base font-bold
        cursor-pointer transition-colors duration-200
        ${liked
          ? "text-[var(--color-heart-active)]"
          : "text-[var(--color-text-muted)] hover:text-[var(--color-heart-active)]/50 hover:bg-[var(--color-heart-active)]/[0.08]"
        }
        focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-heart-active)]/50
      `}
    >
      <HeartIcon filled={liked} />
      <span>{count}</span>
    </button>
  );
}
