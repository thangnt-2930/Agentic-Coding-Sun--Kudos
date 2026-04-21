"use client";

interface CommunityStandardsLinkProps {
  onNotify?: (message: string) => void;
}

export function CommunityStandardsLink({ onNotify }: CommunityStandardsLinkProps) {
  function handleClick(e: React.MouseEvent) {
    e.preventDefault();
    const msg = "Tiêu chuẩn cộng đồng — sắp ra mắt";
    onNotify?.(msg);
    if (!onNotify && typeof window !== "undefined") {
      console.warn("[send-kudos] Community Standards link clicked but no destination configured");
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="ml-auto inline-flex h-10 items-center px-4 py-2.5 text-base leading-6 font-bold font-[family-name:var(--font-montserrat)] text-[var(--color-link-accent)] hover:underline focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-link-accent)]"
    >
      Tiêu chuẩn cộng đồng
    </button>
  );
}
