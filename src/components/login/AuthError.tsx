"use client";

import { useEffect, useState } from "react";

interface AuthErrorProps {
  error: string | null;
  onDismiss?: () => void;
}

export function AuthError({ error, onDismiss }: AuthErrorProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!error) {
      setVisible(false);
      return;
    }

    setVisible(true);

    const timer = setTimeout(() => {
      setVisible(false);
      onDismiss?.();
    }, 5000);

    return () => clearTimeout(timer);
  }, [error, onDismiss]);

  if (!error || !visible) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      className="mt-4 max-w-[480px] px-4 py-3 bg-red-500/10 border border-red-500/30 rounded-[var(--radius-btn)] transition-opacity duration-200 ease-out font-[family-name:var(--font-montserrat)] text-sm font-medium leading-5 text-red-300"
    >
      {error}
    </div>
  );
}
