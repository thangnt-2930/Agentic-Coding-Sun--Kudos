"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { KudoDetailFallback } from "@/components/kudo-detail/KudoDetailFallback";

export default function KudoDetailError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    if (typeof console !== "undefined") {
      console.error("[kudo-detail] route error", error);
    }
  }, [error]);

  return (
    <div
      style={{ zIndex: "var(--z-modal-backdrop)" }}
      className="fixed inset-0 flex items-center justify-center bg-black/55 p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        style={{ zIndex: "var(--z-modal)" }}
        className="relative w-full max-w-[720px] bg-[var(--color-card-bg-cream)] rounded-3xl p-6 sm:p-8 lg:p-10 flex flex-col gap-6 shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
      >
        <KudoDetailFallback
          variant="error"
          onClose={() => router.push("/kudos", { scroll: false })}
          onRetry={reset}
        />
      </div>
    </div>
  );
}
