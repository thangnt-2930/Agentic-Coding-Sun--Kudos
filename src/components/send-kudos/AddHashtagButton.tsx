"use client";

import { PlusIcon } from "@/components/icons/PlusIcon";
import { MaxCount } from "./shared/MaxCount";

interface AddHashtagButtonProps {
  onClick: () => void;
}

export function AddHashtagButton({ onClick }: AddHashtagButtonProps) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-2 h-12 px-3 py-1 rounded-lg border border-[var(--color-border-gold)] bg-white text-[var(--color-text-muted)] text-[11px] leading-4 font-bold tracking-[0.5px] font-[family-name:var(--font-montserrat)] hover:bg-[var(--color-accent-gold-10)]"
      >
        <PlusIcon className="w-4 h-4" />
        <span>Hashtag</span>
      </button>
      <MaxCount value={5} />
    </div>
  );
}
