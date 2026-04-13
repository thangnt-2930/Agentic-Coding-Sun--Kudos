import { UserInfoBlock } from "./UserInfoBlock";
import { HashtagBadge } from "./HashtagBadge";
import { HeartIcon } from "@/components/icons/HeartIcon";
import { LinkIcon } from "@/components/icons/LinkIcon";
import type { KudosPost } from "@/types/live-board";

interface HighlightKudoCardProps {
  kudos: KudosPost;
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

export function HighlightKudoCard({ kudos }: HighlightKudoCardProps) {
  return (
    <article className="flex flex-col gap-4 w-full">
      {/* Sender → Receiver */}
      <UserInfoBlock
        sender={kudos.sender}
        receiver={kudos.receiver}
        variant="dark"
        avatarSize={64}
      />

      {/* Timestamp */}
      <time
        dateTime={kudos.createdAt}
        className="font-[family-name:var(--font-montserrat)] text-base font-bold leading-6 tracking-[0.5px] text-[var(--color-text-muted)]"
      >
        {formatTimestamp(kudos.createdAt)}
      </time>

      {/* Message content (3-line clamp) */}
      <p className="font-[family-name:var(--font-montserrat)] text-xl font-bold leading-8 text-white line-clamp-3">
        {kudos.message}
      </p>

      {/* Hashtags */}
      {kudos.hashtags.length > 0 && (
        <div className="flex flex-wrap gap-2 overflow-hidden max-h-8">
          {kudos.hashtags.slice(0, 5).map((tag) => (
            <HashtagBadge key={tag} tag={tag} />
          ))}
        </div>
      )}

      {/* Action bar (static — interactive in Phase 5) */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-1 text-[var(--color-text-muted)]">
          <HeartIcon
            filled={kudos.isLikedByCurrentUser}
            className={kudos.isLikedByCurrentUser ? "text-[var(--color-heart-active)]" : "text-[var(--color-text-muted)]"}
          />
          <span className="font-[family-name:var(--font-montserrat)] text-base font-bold">
            {kudos.heartCount}
          </span>
        </div>
        <div className="flex items-center gap-1 text-[var(--color-text-muted)]">
          <LinkIcon className="text-[var(--color-text-muted)]" />
          <span className="font-[family-name:var(--font-montserrat)] text-base font-bold">
            Copy Link
          </span>
        </div>
      </div>
    </article>
  );
}
