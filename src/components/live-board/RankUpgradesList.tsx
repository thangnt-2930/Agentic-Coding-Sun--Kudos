import { SunnerListItem } from "./SunnerListItem";
import type { RankUpgrade } from "@/types/live-board";

interface RankUpgradesListProps {
  title: string;
  upgrades: RankUpgrade[];
}

export function RankUpgradesList({ title, upgrades }: RankUpgradesListProps) {
  if (upgrades.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-[family-name:var(--font-montserrat)] text-[22px] font-bold leading-7 text-white whitespace-pre-line">
        {title}
      </h3>
      <div className="flex flex-col gap-3">
        {upgrades.map((u) => (
          <SunnerListItem
            key={u.id}
            avatarUrl={u.avatarUrl}
            name={u.name}
            description={u.newHeroTitle}
          />
        ))}
      </div>
    </div>
  );
}
