interface DisplaySectionHeaderProps {
  subtitle: string;
  title: string;
}

export function DisplaySectionHeader({ subtitle, title }: DisplaySectionHeaderProps) {
  return (
    <div className="flex flex-col gap-4">
      <span className="font-[family-name:var(--font-montserrat)] text-2xl font-bold leading-8 text-[var(--color-accent-gold)]">
        {subtitle}
      </span>
      <h2
        className="font-[family-name:var(--font-montserrat)] text-4xl sm:text-5xl lg:text-[57px] font-bold leading-tight lg:leading-[64px] tracking-[-0.25px] text-white"
        style={{ textShadow: "var(--text-shadow-hero)" }}
      >
        {title}
      </h2>
    </div>
  );
}
