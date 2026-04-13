import { ChevronLeftIcon } from "@/components/icons/ChevronLeftIcon";
import { ChevronRightIcon } from "@/components/icons/ChevronRightIcon";

interface CarouselPaginationProps {
  currentIndex: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  isFirst: boolean;
  isLast: boolean;
}

export function CarouselPagination({
  currentIndex,
  total,
  onPrev,
  onNext,
  isFirst,
  isLast,
}: CarouselPaginationProps) {
  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        onClick={onPrev}
        disabled={isFirst}
        aria-label="Previous"
        className="
          w-8 h-8 flex items-center justify-center rounded
          text-white transition-all duration-150
          hover:bg-white/[0.08]
          focus:outline-2 focus:outline-offset-2 focus:outline-white/50
          disabled:opacity-30 disabled:cursor-not-allowed disabled:pointer-events-none
        "
      >
        <ChevronLeftIcon />
      </button>

      <span className="font-[family-name:var(--font-montserrat)] text-base font-bold text-white tabular-nums min-w-[40px] text-center">
        {currentIndex + 1}/{total}
      </span>

      <button
        type="button"
        onClick={onNext}
        disabled={isLast}
        aria-label="Next"
        className="
          w-8 h-8 flex items-center justify-center rounded
          text-white transition-all duration-150
          hover:bg-white/[0.08]
          focus:outline-2 focus:outline-offset-2 focus:outline-white/50
          disabled:opacity-30 disabled:cursor-not-allowed disabled:pointer-events-none
        "
      >
        <ChevronRightIcon />
      </button>
    </div>
  );
}
