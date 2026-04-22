"use client";

import type { MouseEvent, KeyboardEvent } from "react";
import { UserInfoBlock } from "./UserInfoBlock";
import { HashtagBadge } from "./HashtagBadge";
import { HeartButton } from "./HeartButton";
import { CopyLinkButton } from "./CopyLinkButton";
import type { KudosPost } from "@/types/live-board";

interface HighlightKudoCardProps {
  kudos: KudosPost;
  liked?: boolean;
  heartCount?: number;
  heartDisabled?: boolean;
  onHeartToggle?: () => void;
  onCopyLink?: () => void;
  copyLinkLabel?: string;
  viewDetailsLabel?: string;
  onViewDetails?: () => void;
}

function formatTimestamp(dateString: string): string {
  const date = new Date(dateString);
  const hours = date.getHours().toString().padStart(2, "0");
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  const year = date.getFullYear();
  return `${hours}:${minutes} - ${month}/${day}/${year}`;
}

/**
 * Returns true when the click/key event should NOT trigger the card-level
 * detail-open handler — i.e. it originated from a button, link, or any
 * explicitly interactive descendant.
 */
function isClickOnInteractiveChild(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest('button, a, [role="button"]'));
}

export function HighlightKudoCard({
  kudos,
  liked,
  heartCount,
  heartDisabled,
  onHeartToggle,
  onCopyLink,
  copyLinkLabel = "Copy Link",
  viewDetailsLabel = "Xem chi tiết",
  onViewDetails,
}: HighlightKudoCardProps) {
  const displayLiked = liked ?? kudos.isLikedByCurrentUser;
  const displayCount = heartCount ?? kudos.heartCount;

  const handleCardClick = (e: MouseEvent<HTMLElement>) => {
    if (!onViewDetails) return;
    if (isClickOnInteractiveChild(e.target)) return;
    onViewDetails();
  };

  const handleCardKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (!onViewDetails) return;
    if (e.key !== "Enter" && e.key !== " ") return;
    if (isClickOnInteractiveChild(e.target)) return;
    e.preventDefault();
    onViewDetails();
  };

  return (
    <article
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      role={onViewDetails ? "button" : undefined}
      tabIndex={onViewDetails ? 0 : undefined}
      aria-label={onViewDetails ? viewDetailsLabel : undefined}
      className={`flex flex-col gap-4 p-6 bg-[var(--color-card-bg-cream)] rounded-[var(--radius-card-kudos)] transition-shadow duration-200 ${
        onViewDetails
          ? "cursor-pointer hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)] focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-gold)]"
          : ""
      }`}
    >
      {/* Sender → Receiver (vertical stack: avatar top, name, dept+badge) */}
      <UserInfoBlock
        sender={kudos.sender}
        receiver={kudos.receiver}
        variant="light"
        avatarSize={56}
        layout="vertical"
      />

      {/* Nested content card (timestamp + message + hashtags) */}
      <div className="flex flex-col gap-3 p-4 bg-[var(--color-card-bg-light)] rounded-[var(--radius-card-kudos)]">
        {/* Timestamp */}
        <time
          dateTime={kudos.createdAt}
          className="font-[family-name:var(--font-montserrat)] text-base font-bold leading-6 tracking-[0.5px] text-[var(--color-text-muted)]"
        >
          {formatTimestamp(kudos.createdAt)}
        </time>

        {/* Message content (3-line clamp) */}
        <p className="font-[family-name:var(--font-montserrat)] text-xl font-bold leading-8 text-[#00101A] line-clamp-3">
          {kudos.message}
        </p>

        {/* Hashtags (single-line overflow) */}
        {kudos.hashtags.length > 0 && (
          <div className="flex flex-wrap gap-2 overflow-hidden max-h-8">
            {kudos.hashtags.slice(0, 5).map((tag) => (
              <HashtagBadge key={tag} tag={tag} />
            ))}
          </div>
        )}
      </div>

      {/* Action bar: heart · copy link · view details */}
      <div className="flex items-center justify-between gap-2 pt-2">
        <HeartButton
          liked={displayLiked}
          count={displayCount}
          disabled={heartDisabled}
          onToggle={onHeartToggle ?? (() => {})}
        />
        <div className="flex items-center gap-2">
          <CopyLinkButton
            label={copyLinkLabel}
            onClick={onCopyLink ?? (() => {})}
          />
          <button
            type="button"
            onClick={onViewDetails}
            className="
              flex items-center gap-1 px-2 py-1 rounded
              font-[family-name:var(--font-montserrat)] text-base font-bold
              text-[var(--color-text-muted)]
              cursor-pointer transition-colors duration-150
              hover:bg-black/[0.04] hover:text-[#00101A]
              focus:outline-2 focus:outline-offset-2 focus:outline-[var(--color-accent-gold)]/50
            "
            aria-label={viewDetailsLabel}
          >
            <span>{viewDetailsLabel}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
