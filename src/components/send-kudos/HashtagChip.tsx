"use client";

import { CloseIcon } from "@/components/icons/CloseIcon";
import type { Hashtag } from "@/types/live-board";

interface HashtagChipProps {
  hashtag: Hashtag;
  onRemove: (id: string) => void;
}

export function HashtagChip({ hashtag, onRemove }: HashtagChipProps) {
  return (
    <span className="inline-flex items-center gap-2 h-12 px-3 py-1 rounded-lg border border-[var(--color-border-gold)] bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)] text-[11px] leading-4 font-bold tracking-[0.5px] font-[family-name:var(--font-montserrat)]">
      <span>#{hashtag.name}</span>
      <button
        type="button"
        aria-label={`Xóa hashtag ${hashtag.name}`}
        onClick={() => onRemove(hashtag.id)}
        className="shrink-0 text-[var(--color-bg-primary)]"
      >
        <CloseIcon className="w-4 h-4" />
      </button>
    </span>
  );
}
