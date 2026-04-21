import Image from "next/image";
import { UserInfoBlock } from "./UserInfoBlock";
import { HashtagBadge } from "./HashtagBadge";
import { HeartButton } from "./HeartButton";
import { CopyLinkButton } from "./CopyLinkButton";
import type { KudosPost } from "@/types/live-board";

interface KudoCardProps {
  kudos: KudosPost;
  liked?: boolean;
  heartCount?: number;
  heartDisabled?: boolean;
  onHeartToggle?: () => void;
  onCopyLink?: () => void;
  copyLinkLabel?: string;
  onHashtagClick?: (tag: string) => void;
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

export function KudoCard({ kudos, liked, heartCount, heartDisabled, onHeartToggle, onCopyLink, copyLinkLabel = "Copy Link", onHashtagClick }: KudoCardProps) {
  const displayLiked = liked ?? kudos.isLikedByCurrentUser;
  const displayCount = heartCount ?? kudos.heartCount;
  const displaySender = kudos.anonymous
    ? {
        ...kudos.sender,
        name: "Người ẩn danh",
        avatarUrl: "",
        department: "",
        starCount: 0,
        heroTitle: null,
      }
    : kudos.sender;
  return (
    <article className="flex flex-col gap-4 pt-6 pb-6 pl-6 pr-4 bg-[var(--color-card-bg-cream)] rounded-[var(--radius-card-kudos)]">
      {/* Sender → Receiver */}
      <UserInfoBlock
        sender={displaySender}
        receiver={kudos.receiver}
        variant="light"
        avatarSize={48}
      />

      {/* Timestamp */}
      <time
        dateTime={kudos.createdAt}
        className="font-[family-name:var(--font-montserrat)] text-base font-bold leading-6 tracking-[0.5px] text-[var(--color-text-muted)]"
      >
        {formatTimestamp(kudos.createdAt)}
      </time>

      {/* Danh hiệu headline */}
      {kudos.title && (
        <h3 className="font-[family-name:var(--font-montserrat)] text-[22px] font-bold leading-7 text-[#00101A]">
          {kudos.title}
        </h3>
      )}

      {/* Message content (5-line clamp) — renders HTML from TipTap (sanitized server-side) */}
      <div
        className="font-[family-name:var(--font-montserrat)] text-xl font-bold leading-8 text-[#00101A] line-clamp-5 kudo-message"
        dangerouslySetInnerHTML={{ __html: kudos.message }}
      />

      {/* Attached images */}
      {kudos.images.length > 0 && (
        <div className="flex gap-2 overflow-hidden">
          {kudos.images.slice(0, 5).map((img, i) => (
            <div key={i} className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden cursor-pointer hover:opacity-85">
              <Image
                src={img}
                alt={`Attachment ${i + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {/* Hashtags */}
      {kudos.hashtags.length > 0 && (
        <div className="flex flex-wrap gap-2 overflow-hidden max-h-8">
          {kudos.hashtags.slice(0, 5).map((tag) => (
            <HashtagBadge key={tag} tag={tag} onClick={onHashtagClick} />
          ))}
        </div>
      )}

      {/* Action bar */}
      <div className="flex items-center justify-between pt-2">
        <HeartButton
          liked={displayLiked}
          count={displayCount}
          disabled={heartDisabled}
          onToggle={onHeartToggle ?? (() => {})}
        />
        <CopyLinkButton
          label={copyLinkLabel}
          onClick={onCopyLink ?? (() => {})}
        />
      </div>
    </article>
  );
}
