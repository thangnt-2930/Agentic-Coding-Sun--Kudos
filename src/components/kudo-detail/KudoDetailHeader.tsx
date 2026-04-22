import { UserInfoBlock } from "@/components/live-board/UserInfoBlock";
import type { UserSummary } from "@/types/live-board";

interface KudoDetailHeaderProps {
  sender: UserSummary;
  receiver: UserSummary;
}

export function KudoDetailHeader({ sender, receiver }: KudoDetailHeaderProps) {
  return (
    <>
      <UserInfoBlock
        sender={sender}
        receiver={receiver}
        variant="light"
        avatarSize={96}
        layout="vertical"
      />
      <div className="h-px w-full bg-[var(--color-border-gold)]/30" />
    </>
  );
}
