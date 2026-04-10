import { TargetIcon } from "@/components/icons/TargetIcon";
import { DiamondIcon } from "@/components/icons/DiamondIcon";

interface PrizeInfoProps {
  prizeCount: string;
  prizeUnit: string;
  prizeValue: string;
  prizeCountLabel?: string;
  prizeValueLabel?: string;
}

export function PrizeInfo({
  prizeCount,
  prizeUnit,
  prizeValue,
  prizeCountLabel = "Số lượng giải thưởng:",
  prizeValueLabel = "Giá trị giải thưởng:",
}: PrizeInfoProps) {
  return (
    <div className="flex flex-col gap-3 mt-4">
      {/* Prize count */}
      <div
        className="flex items-center gap-3"
        aria-label={`${prizeCountLabel} ${prizeCount} ${prizeUnit}`.trim()}
      >
        <TargetIcon className="w-6 h-6 text-[var(--color-accent-gold)] shrink-0" />
        <span className="font-[family-name:var(--font-montserrat)] text-base font-medium text-white/70">
          {prizeCountLabel}
        </span>
        <span className="bg-[var(--color-accent-gold)]/15 px-2.5 py-0.5 rounded font-[family-name:var(--font-montserrat)] text-base font-bold text-[var(--color-accent-gold)]">
          {prizeCount}
        </span>
        {prizeUnit && (
          <span className="font-[family-name:var(--font-montserrat)] text-base text-white/70">
            {prizeUnit}
          </span>
        )}
      </div>

      {/* Prize value */}
      <div
        className="flex items-center gap-3"
        aria-label={`${prizeValueLabel} ${prizeValue}`}
      >
        <DiamondIcon className="w-6 h-6 text-[var(--color-accent-gold)] shrink-0" />
        <span className="font-[family-name:var(--font-montserrat)] text-base font-medium text-white/70">
          {prizeValueLabel}
        </span>
        <span className="font-[family-name:var(--font-montserrat)] text-lg lg:text-xl font-bold text-[var(--color-accent-gold)]">
          {prizeValue}
        </span>
      </div>
    </div>
  );
}
