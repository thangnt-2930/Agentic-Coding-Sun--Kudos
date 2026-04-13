import { SunnerListItem } from "./SunnerListItem";
import type { GiftRecipient } from "@/types/live-board";

interface GiftRecipientsListProps {
  title: string;
  recipients: GiftRecipient[];
}

export function GiftRecipientsList({ title, recipients }: GiftRecipientsListProps) {
  if (recipients.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-[family-name:var(--font-montserrat)] text-[22px] font-bold leading-7 text-white whitespace-pre-line">
        {title}
      </h3>
      <div className="flex flex-col gap-3">
        {recipients.map((r) => (
          <SunnerListItem
            key={r.id}
            avatarUrl={r.avatarUrl}
            name={r.name}
            description={r.giftDescription}
          />
        ))}
      </div>
    </div>
  );
}
