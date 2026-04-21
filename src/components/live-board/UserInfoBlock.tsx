import Image from "next/image";
import { SendIcon } from "@/components/icons/SendIcon";
import type { UserSummary } from "@/types/live-board";

interface UserInfoBlockProps {
  sender: UserSummary;
  receiver: UserSummary;
  variant: "dark" | "light";
  avatarSize?: number;
  layout?: "horizontal" | "vertical";
}

function UserBadge({ heroTitle }: { heroTitle: string | null }) {
  if (!heroTitle) return null;

  const badgeMap: Record<string, string> = {
    "New Hero": "/assets/live-board/badges/new-hero.png",
    "Rising Hero": "/assets/live-board/badges/rising-hero.png",
    "Super Hero": "/assets/live-board/badges/super-hero.png",
    "Legend Hero": "/assets/live-board/badges/legend-hero.png",
  };

  const src = badgeMap[heroTitle];
  if (!src) return null;

  return (
    <Image
      src={src}
      alt={heroTitle}
      width={24}
      height={24}
      className="inline-block shrink-0"
    />
  );
}

function UserInfo({
  user,
  variant,
  avatarSize,
  layout,
}: {
  user: UserSummary;
  variant: "dark" | "light";
  avatarSize: number;
  layout: "horizontal" | "vertical";
}) {
  const nameColor = variant === "dark" ? "text-white" : "text-[#00101A]";
  const metaColor = variant === "dark" ? "text-[var(--color-text-muted)]" : "text-[#998C5F]";

  const avatar = (
    <div
      className="relative shrink-0 rounded-full overflow-hidden"
      style={{
        width: avatarSize,
        height: avatarSize,
        border: "1.869px solid #FFF",
      }}
    >
      <Image
        src={user.avatarUrl || "/assets/logo-saa.png"}
        alt={user.name}
        fill
        className="object-cover"
      />
    </div>
  );

  const info = (
    <div
      className={`flex flex-col gap-0.5 min-w-0 ${
        layout === "vertical" ? "items-center text-center" : ""
      }`}
    >
      <span
        className={`font-[family-name:var(--font-montserrat)] text-[22px] font-bold leading-7 truncate max-w-full ${nameColor}`}
      >
        {user.name}
      </span>
      <div
        className={`flex items-center gap-1 font-[family-name:var(--font-montserrat)] text-sm font-bold leading-5 ${metaColor}`}
      >
        <span className="shrink-0">{user.starCount.toLocaleString()} *</span>
        {user.department && (
          <>
            <span className="opacity-40 shrink-0">·</span>
            <span className="truncate">{user.department}</span>
          </>
        )}
        <UserBadge heroTitle={user.heroTitle} />
      </div>
    </div>
  );

  if (layout === "vertical") {
    return (
      <div className="flex flex-col items-center gap-2 min-w-0 flex-1">
        {avatar}
        {info}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5 min-w-0">
      {avatar}
      {info}
    </div>
  );
}

export function UserInfoBlock({
  sender,
  receiver,
  variant,
  avatarSize = 48,
  layout = "horizontal",
}: UserInfoBlockProps) {
  return (
    <div
      className={`flex gap-2.5 min-w-0 ${
        layout === "vertical" ? "items-center" : "items-center"
      }`}
    >
      <UserInfo user={sender} variant={variant} avatarSize={avatarSize} layout={layout} />
      <SendIcon
        className={`shrink-0 ${variant === "light" ? "text-[#00101A]" : "text-[var(--color-accent-gold)]"}`}
      />
      <UserInfo user={receiver} variant={variant} avatarSize={avatarSize} layout={layout} />
    </div>
  );
}
