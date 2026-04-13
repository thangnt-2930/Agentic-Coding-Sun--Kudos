"use client";

import { LinkIcon } from "@/components/icons/LinkIcon";

interface CopyLinkButtonProps {
  label: string;
  onClick: () => void;
}

export function CopyLinkButton({ label, onClick }: CopyLinkButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Copy link"
      className="
        flex items-center gap-1 px-2 py-1 rounded
        font-[family-name:var(--font-montserrat)] text-base font-bold
        text-[var(--color-text-muted)]
        cursor-pointer transition-colors duration-150
        hover:bg-white/[0.08] hover:text-[var(--color-accent-gold)]
        focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-gold)]/50
      "
    >
      <LinkIcon />
      <span>{label}</span>
    </button>
  );
}
