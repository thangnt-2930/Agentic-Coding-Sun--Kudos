import Image from "next/image";
import { SendIcon } from "@/components/icons/SendIcon";
import type { UserSummary } from "@/types/live-board";

interface UserInfoBlockProps {
  sender: UserSummary;
  receiver: UserSummary;
  variant: "dark" | "light";
  avatarSize?: number;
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
      className="inline-block"
    />
  );
}

function UserInfo({
  user,
  variant,
  avatarSize,
}: {
  user: UserSummary;
  variant: "dark" | "light";
  avatarSize: number;
}) {
  const nameColor = variant === "dark" ? "text-white" : "text-[#00101A]";
  const metaColor = variant === "dark" ? "text-[var(--color-text-muted)]" : "text-[var(--color-text-muted)]";

  return (
    <div className="flex items-center gap-2.5">
      <div
        className="relative shrink-0 rounded-full overflow-hidden"
        style={{
          width: avatarSize,
          height: avatarSize,
          border: variant === "dark" ? "1.869px solid #FFF" : "1.869px solid #FFF",
        }}
      >
        <Image
          src={user.avatarUrl || "/assets/logo-saa.png"}
          alt={user.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex flex-col gap-0.5">
        <span className={`font-[family-name:var(--font-montserrat)] text-[22px] font-bold leading-7 ${nameColor}`}>
          {user.name}
        </span>
        <div className={`flex items-center gap-1 font-[family-name:var(--font-montserrat)] text-sm font-bold leading-5 ${metaColor}`}>
          <span>{user.starCount.toLocaleString()} *</span>
          {user.department && (
            <>
              <span className="opacity-40">·</span>
              <span>{user.department}</span>
            </>
          )}
          <UserBadge heroTitle={user.heroTitle} />
        </div>
      </div>
    </div>
  );
}

export function UserInfoBlock({ sender, receiver, variant, avatarSize = 48 }: UserInfoBlockProps) {
  return (
    <div className="flex items-center gap-2.5 flex-wrap">
      <UserInfo user={sender} variant={variant} avatarSize={avatarSize} />
      <SendIcon className={variant === "dark" ? "text-[var(--color-accent-gold)] shrink-0" : "text-[var(--color-accent-gold)] shrink-0"} />
      <UserInfo user={receiver} variant={variant} avatarSize={avatarSize} />
    </div>
  );
}
