"use client";

import { HeartIcon } from "@/components/icons/HeartIcon";

interface HeartButtonProps {
  liked: boolean;
  count: number;
  disabled?: boolean;
  onToggle: () => void;
}

export function HeartButton({ liked, count, disabled, onToggle }: HeartButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={disabled}
      aria-label={disabled ? "Không thể thả tim cho kudo của chính mình" : "Like"}
      aria-pressed={liked}
      title={disabled ? "Không thể thả tim cho kudo của chính mình" : undefined}
      className={`
        flex items-center gap-1 px-2 py-1 rounded
        font-[family-name:var(--font-montserrat)] text-base font-bold
        transition-colors duration-200
        ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}
        ${liked
          ? "text-[var(--color-heart-active)]"
          : "text-[var(--color-text-muted)] hover:text-[var(--color-heart-active)]/50 hover:bg-[var(--color-heart-active)]/[0.08]"
        }
        focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-heart-active)]/50
        disabled:hover:bg-transparent disabled:hover:text-[var(--color-text-muted)]
      `}
    >
      <HeartIcon filled={liked} />
      <span>{count}</span>
    </button>
  );
}
