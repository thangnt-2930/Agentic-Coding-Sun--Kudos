"use client";

import { GiftIcon } from "@/components/icons/GiftIcon";

interface OpenGiftButtonProps {
  label: string;
  disabled?: boolean;
  onClick?: () => void;
}

export function OpenGiftButton({ label, disabled, onClick }: OpenGiftButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="
        flex items-center justify-center gap-2
        w-full px-6 py-3
        bg-[var(--color-accent-gold)] rounded-[var(--radius-btn)]
        font-[family-name:var(--font-montserrat)] text-base font-bold text-[var(--color-bg-primary)]
        cursor-pointer
        transition-all duration-150 ease-in-out
        hover:bg-[var(--color-accent-gold-hover)] hover:shadow-[var(--shadow-btn-hover)]
        active:bg-[var(--color-accent-gold-active)] active:scale-[0.98]
        focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-gold)]
        disabled:bg-[var(--color-text-muted)] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none
      "
    >
      <GiftIcon className="text-[var(--color-bg-primary)]" />
      {label}
    </button>
  );
}
