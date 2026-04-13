"use client";

import { useEffect } from "react";
import { DisplaySectionHeader } from "./DisplaySectionHeader";
import { DropdownFilter } from "./DropdownFilter";
import { KudosCarousel } from "./KudosCarousel";
import { CarouselPagination } from "./CarouselPagination";
import { useCarousel } from "@/hooks/use-carousel";
import { useHighlightKudos } from "@/hooks/use-highlight-kudos";
import type { KudosPost } from "@/types/live-board";

interface HighlightKudosProps {
  subtitle: string;
  title: string;
  filterHashtagLabel: string;
  filterDepartmentLabel: string;
  initialKudos: KudosPost[];
}

export function HighlightKudos({
  subtitle,
  title,
  filterHashtagLabel,
  filterDepartmentLabel,
  initialKudos,
}: HighlightKudosProps) {
  const {
    kudos,
    filters,
    setHashtagFilter,
    setDepartmentFilter,
    hashtags,
    departments,
  } = useHighlightKudos({ initialKudos });

  const carousel = useCarousel({ total: kudos.length });

  // Reset carousel to first card when filters change
  useEffect(() => {
    carousel.reset();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.hashtag, filters.department]);

  return (
    <section className="w-full px-4 sm:px-10 lg:px-[var(--spacing-page-x)]">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <DisplaySectionHeader subtitle={subtitle} title={title} />

        <div className="flex items-center gap-2">
          <DropdownFilter
            label={filterHashtagLabel}
            options={hashtags}
            value={filters.hashtag}
            onChange={setHashtagFilter}
          />
          <DropdownFilter
            label={filterDepartmentLabel}
            options={departments}
            value={filters.department}
            onChange={setDepartmentFilter}
          />
        </div>
      </div>

      {kudos.length > 0 ? (
        <>
          <KudosCarousel
            kudos={kudos}
            currentIndex={carousel.currentIndex}
            onPrev={carousel.prev}
            onNext={carousel.next}
            isFirst={carousel.isFirst}
            isLast={carousel.isLast}
            touchHandlers={carousel.touchHandlers}
          />

          <div className="flex justify-center mt-6">
            <CarouselPagination
              currentIndex={carousel.currentIndex}
              total={kudos.length}
              onPrev={carousel.prev}
              onNext={carousel.next}
              isFirst={carousel.isFirst}
              isLast={carousel.isLast}
            />
          </div>
        </>
      ) : (
        <p className="font-[family-name:var(--font-montserrat)] text-base text-white/50 py-8">
          No highlight kudos available.
        </p>
      )}
    </section>
  );
}
