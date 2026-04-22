import { formatKudoTimestamp } from "@/libs/format-date";

interface KudoDetailMetaProps {
  createdAt: string;
}

export function KudoDetailMeta({ createdAt }: KudoDetailMetaProps) {
  return (
    <time
      dateTime={createdAt}
      className="text-sm leading-5 font-bold text-[var(--color-text-muted)] font-[family-name:var(--font-montserrat)]"
    >
      {formatKudoTimestamp(createdAt)}
    </time>
  );
}
