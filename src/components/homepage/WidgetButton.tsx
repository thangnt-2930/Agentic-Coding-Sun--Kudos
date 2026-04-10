"use client";

import Link from "next/link";
import Image from "next/image";
import { PenIcon } from "@/components/icons/PenIcon";

export function WidgetButton() {
  return (
    <Link
      href="/nominate"
      aria-label="Quick action"
      role="button"
      className="fixed bottom-8 right-8 z-40 w-[105px] h-16 bg-[var(--color-accent-gold)] rounded-[var(--radius-widget)] flex items-center justify-center gap-1 shadow-[var(--shadow-widget)] cursor-pointer hover:bg-[var(--color-accent-gold-hover)] hover:-translate-y-0.5 transition-all duration-150 text-[var(--color-bg-primary)]"
    >
      <PenIcon className="w-5 h-5" />
      <span className="text-lg font-bold">/</span>
      <Image
        src="/assets/logo-saa.png"
        alt=""
        width={24}
        height={24}
        className="w-6 h-6"
        aria-hidden="true"
      />
    </Link>
  );
}
