"use client";

import { useEffect, useRef } from "react";
import { useKudoModalStore } from "@/libs/stores/kudo-modal-store";
import { useFocusTrap } from "@/hooks/use-focus-trap";
import type { KudosPost } from "@/types/live-board";
import { SendKudosForm } from "./SendKudosForm";

interface SendKudosModalProps {
  currentUserId: string;
  onSuccess: (kudo: KudosPost) => void;
}

export function SendKudosModal({ currentUserId, onSuccess }: SendKudosModalProps) {
  const isOpen = useKudoModalStore((s) => s.isOpen);
  const close = useKudoModalStore((s) => s.close);
  const containerRef = useRef<HTMLDivElement>(null);

  useFocusTrap(containerRef, isOpen);

  useEffect(() => {
    if (!isOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  if (!isOpen) return null;

  return (
    <div
      style={{ zIndex: "var(--z-modal-backdrop)" }}
      className="fixed inset-0 flex items-center justify-center bg-black/50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="kudo-modal-title"
        style={{ zIndex: "var(--z-modal)" }}
        className="relative w-full max-w-[752px] max-h-[90vh] overflow-y-auto bg-[var(--color-kudo-modal-bg)] rounded-3xl p-10 flex flex-col gap-8"
      >
        <h2
          id="kudo-modal-title"
          className="text-center text-[32px] leading-10 font-bold text-[var(--color-bg-primary)] font-[family-name:var(--font-montserrat)]"
        >
          Gửi lời cám ơn và ghi nhận đến đồng đội
        </h2>
        <SendKudosForm
          currentUserId={currentUserId}
          onSuccess={onSuccess}
          onClose={close}
        />
      </div>
    </div>
  );
}
