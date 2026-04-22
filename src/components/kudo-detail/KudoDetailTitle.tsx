interface KudoDetailTitleProps {
  children: string;
}

export function KudoDetailTitle({ children }: KudoDetailTitleProps) {
  return (
    <h2
      id="kudo-detail-title"
      className="text-center text-[22px] leading-7 font-bold uppercase tracking-[0.5px] text-[var(--color-bg-primary)] font-[family-name:var(--font-montserrat)]"
    >
      {children}
    </h2>
  );
}
