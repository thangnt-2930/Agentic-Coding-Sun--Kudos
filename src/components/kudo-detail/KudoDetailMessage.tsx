interface KudoDetailMessageProps {
  html: string;
}

export function KudoDetailMessage({ html }: KudoDetailMessageProps) {
  return (
    <div
      className="w-full p-6 bg-[var(--color-card-bg-light)] border border-[var(--color-border-gold)]/30 rounded-lg text-base leading-7 font-bold text-[var(--color-bg-primary)] whitespace-pre-wrap font-[family-name:var(--font-montserrat)] break-words kudo-message"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
