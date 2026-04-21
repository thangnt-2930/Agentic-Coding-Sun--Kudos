"use client";

import { useRef } from "react";
import { PenIcon } from "@/components/icons/PenIcon";
import { SearchIcon } from "@/components/icons/SearchIcon";
import { useKudoModalStore } from "@/libs/stores/kudo-modal-store";

interface KudosInputBarProps {
  placeholder: string;
  onClick?: () => void;
}

export function KudosInputBar({ placeholder, onClick }: KudosInputBarProps) {
  const open = useKudoModalStore((s) => s.open);
  const ref = useRef<HTMLButtonElement>(null);

  function handleClick() {
    if (onClick) {
      onClick();
      return;
    }
    open(ref.current);
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={handleClick}
      className="
        w-full flex items-center gap-2.5
        px-6 py-4
        rounded-[var(--radius-pill)]
        bg-[var(--color-accent-gold-10)]
        border border-[var(--color-accent-gold)]/50
        cursor-pointer
        transition-colors duration-150 ease-in-out
        hover:bg-[var(--color-accent-gold-40)]
        focus:border-[var(--color-accent-gold)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-gold)]/30
      "
    >
      <PenIcon className="shrink-0 text-[var(--color-accent-gold)]" />
      <span className="flex-1 text-left font-[family-name:var(--font-montserrat)] text-base font-bold leading-6 text-[var(--color-text-muted)]">
        {placeholder}
      </span>
      <SearchIcon className="shrink-0 text-[var(--color-accent-gold)]" />
    </button>
  );
}
