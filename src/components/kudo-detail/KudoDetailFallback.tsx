"use client";

import { SpinnerIcon } from "@/components/icons/SpinnerIcon";
import { KudoDetailCloseButton } from "./KudoDetailCloseButton";

interface KudoDetailFallbackProps {
  variant: "skeleton" | "not-found" | "error";
  onClose?: () => void;
  onRetry?: () => void;
}

export function KudoDetailFallback({
  variant,
  onClose,
  onRetry,
}: KudoDetailFallbackProps) {
  if (variant === "skeleton") {
    return (
      <div
        className="flex flex-col items-center gap-6 py-16"
        aria-busy="true"
        aria-live="polite"
      >
        <SpinnerIcon className="w-10 h-10 animate-spin text-[var(--color-border-gold)]" />
        <p className="text-lg leading-7 font-bold text-[var(--color-text-muted)] font-[family-name:var(--font-montserrat)]">
          Đang tải...
        </p>
      </div>
    );
  }

  const title =
    variant === "not-found"
      ? "Kudo không tồn tại hoặc đã bị xoá."
      : "Không tải được kudo.";

  return (
    <div
      className="flex flex-col items-center gap-4 py-12 text-center"
      role={variant === "error" ? "alert" : undefined}
    >
      <p className="text-lg leading-7 font-bold text-[var(--color-text-muted)] font-[family-name:var(--font-montserrat)]">
        {title}
      </p>
      <div className="flex items-center gap-2">
        {variant === "error" && onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex h-10 items-center px-4 py-2 rounded border border-[var(--color-border-gold)] bg-[rgba(255,234,158,0.1)] text-base leading-6 font-bold text-[var(--color-bg-primary)] font-[family-name:var(--font-montserrat)] hover:bg-[rgba(255,234,158,0.2)]"
          >
            Thử lại
          </button>
        )}
        {onClose && <KudoDetailCloseButton onClick={onClose} />}
      </div>
    </div>
  );
}
