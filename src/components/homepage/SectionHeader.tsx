interface SectionHeaderProps {
  caption: string;
  title: string;
  description?: string;
}

export function SectionHeader({ caption, title, description }: SectionHeaderProps) {
  return (
    <div className="flex flex-col gap-4 mb-8 lg:mb-12">
      <span className="font-[family-name:var(--font-montserrat)] text-base font-semibold text-white/50 uppercase tracking-[2px]">
        {caption}
      </span>
      <div className="w-20 h-0.5 bg-[var(--color-accent-gold)]" />
      <h2 className="font-[family-name:var(--font-montserrat)] text-2xl sm:text-[32px] lg:text-[40px] font-bold leading-tight lg:leading-[52px] text-white">
        {title}
      </h2>
      {description && (
        <p className="font-[family-name:var(--font-montserrat)] text-base leading-7 text-white/70 whitespace-pre-line">
          {description}
        </p>
      )}
    </div>
  );
}
