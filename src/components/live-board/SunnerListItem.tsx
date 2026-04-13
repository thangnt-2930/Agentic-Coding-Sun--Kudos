import Image from "next/image";

interface SunnerListItemProps {
  avatarUrl: string;
  name: string;
  description?: string;
  onClick?: () => void;
}

export function SunnerListItem({ avatarUrl, name, description, onClick }: SunnerListItemProps) {
  return (
    <div
      className={`flex items-center gap-3 ${onClick ? "cursor-pointer" : ""}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(); } } : undefined}
    >
      <div className="relative w-12 h-12 shrink-0 rounded-full overflow-hidden">
        <Image
          src={avatarUrl || "/assets/logo-saa.png"}
          alt={name}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-0.5 min-w-0">
        <span className="font-[family-name:var(--font-montserrat)] text-[22px] font-bold leading-7 text-white truncate">
          {name}
        </span>
        {description && (
          <span className="font-[family-name:var(--font-montserrat)] text-base font-bold leading-6 tracking-[0.15px] text-[var(--color-text-muted)] truncate">
            {description}
          </span>
        )}
      </div>
    </div>
  );
}
