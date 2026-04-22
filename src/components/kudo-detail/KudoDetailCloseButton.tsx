"use client";

interface KudoDetailCloseButtonProps {
  onClick: () => void;
  label?: string;
}

export function KudoDetailCloseButton({
  onClick,
  label = "Đóng",
}: KudoDetailCloseButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center px-3 py-2 rounded text-base leading-6 font-bold text-[var(--color-bg-primary)] font-[family-name:var(--font-montserrat)] hover:bg-black/5 focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-bg-primary)] cursor-pointer"
    >
      {label}
    </button>
  );
}
