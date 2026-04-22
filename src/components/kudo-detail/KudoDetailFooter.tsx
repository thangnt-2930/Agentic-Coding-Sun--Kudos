"use client";

import { HeartButton } from "@/components/live-board/HeartButton";
import { CopyLinkButton } from "@/components/live-board/CopyLinkButton";
import { KudoDetailCloseButton } from "./KudoDetailCloseButton";

interface KudoDetailFooterProps {
  liked: boolean;
  heartCount: number;
  heartDisabled: boolean;
  onHeartToggle: () => void;
  onCopyLink: () => void;
  onClose: () => void;
  copyLinkLabel?: string;
}

export function KudoDetailFooter({
  liked,
  heartCount,
  heartDisabled,
  onHeartToggle,
  onCopyLink,
  onClose,
  copyLinkLabel = "Sao chép link",
}: KudoDetailFooterProps) {
  return (
    <>
      <div className="h-px w-full bg-[var(--color-border-gold)]/30" />
      <div className="flex flex-wrap items-center gap-2">
        <HeartButton
          liked={liked}
          count={heartCount}
          disabled={heartDisabled}
          onToggle={onHeartToggle}
        />
        <div className="ml-auto flex items-center gap-1">
          <CopyLinkButton label={copyLinkLabel} onClick={onCopyLink} />
          <KudoDetailCloseButton onClick={onClose} />
        </div>
      </div>
    </>
  );
}
