"use client";

import { CloseIcon } from "@/components/icons/CloseIcon";
import { SendIcon } from "@/components/icons/SendIcon";
import { SpinnerIcon } from "@/components/icons/SpinnerIcon";

interface ModalFooterProps {
  canSubmit: boolean;
  isSubmitting: boolean;
  onCancel: () => void;
}

export function ModalFooter({ canSubmit, isSubmitting, onCancel }: ModalFooterProps) {
  return (
    <div className="flex w-full flex-row items-start gap-6 h-[60px]">
      <button
        type="button"
        onClick={onCancel}
        className="inline-flex h-[60px] items-center gap-2 px-10 py-4 rounded border border-[var(--color-border-gold)] bg-[var(--color-kudo-btn-secondary-bg)] text-[var(--color-bg-primary)] text-base leading-6 font-bold tracking-[0.15px] font-[family-name:var(--font-montserrat)] hover:bg-[var(--color-kudo-btn-secondary-hover)]"
      >
        <span>Hủy</span>
        <CloseIcon />
      </button>
      <button
        type="submit"
        disabled={!canSubmit || isSubmitting}
        className="flex-1 inline-flex h-[60px] items-center justify-center gap-2 p-4 rounded-lg bg-[var(--color-accent-gold)] text-[var(--color-bg-primary)] text-[22px] leading-7 font-bold font-[family-name:var(--font-montserrat)] hover:bg-[var(--color-accent-gold-hover)] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <span>Gửi</span>
        {isSubmitting ? (
          <SpinnerIcon className="w-6 h-6 animate-spin" />
        ) : (
          <SendIcon />
        )}
      </button>
    </div>
  );
}
