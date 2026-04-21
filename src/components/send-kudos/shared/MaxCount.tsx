interface MaxCountProps {
  value: number;
}

export function MaxCount({ value }: MaxCountProps) {
  return (
    <span className="text-[11px] leading-4 font-bold tracking-[0.5px] text-[var(--color-text-muted)] font-[family-name:var(--font-montserrat)]">
      Tối đa {value}
    </span>
  );
}
