interface HashtagBadgeProps {
  tag: string;
  onClick?: (tag: string) => void;
}

export function HashtagBadge({ tag, onClick }: HashtagBadgeProps) {
  const handleClick = onClick ? () => onClick(tag) : undefined;

  return (
    <span
      role={onClick ? "button" : undefined}
      aria-label={onClick ? `Filter by #${tag}` : undefined}
      tabIndex={onClick ? 0 : -1}
      onClick={handleClick}
      onKeyDown={onClick ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(tag); } } : undefined}
      className={`
        inline-flex items-center px-3 py-1
        rounded-[var(--radius-pill)]
        bg-[var(--color-hashtag-bg)]
        font-[family-name:var(--font-montserrat)] text-base font-bold leading-6 tracking-[0.5px] text-white
        ${onClick ? "cursor-pointer hover:opacity-80 focus:outline-2 focus:outline-offset-2 focus:outline-white/50" : ""}
      `}
    >
      #{tag}
    </span>
  );
}
