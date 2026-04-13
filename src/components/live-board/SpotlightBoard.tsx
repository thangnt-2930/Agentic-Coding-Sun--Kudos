"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { SearchIcon } from "@/components/icons/SearchIcon";
import type { SpotlightData } from "@/types/live-board";

interface SpotlightBoardProps {
  data: SpotlightData;
  kudosLabel: string;
  searchPlaceholder: string;
}

interface WordPosition {
  text: string;
  userId: string;
  size: number;
  x: number;
  y: number;
  rotate: number;
}

export function SpotlightBoard({ data, kudosLabel, searchPlaceholder }: SpotlightBoardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [words, setWords] = useState<WordPosition[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredSearch = searchQuery.toLowerCase().trim();

  const wordData = useMemo(() => {
    if (data.recipients.length === 0) return [];

    const maxCount = Math.max(...data.recipients.map((r) => r.kudosCount));
    const minSize = 8;
    const maxSize = 20;

    return data.recipients.slice(0, 200).map((r) => ({
      text: r.name,
      userId: r.userId,
      size: minSize + ((r.kudosCount / Math.max(maxCount, 1)) * (maxSize - minSize)),
    }));
  }, [data.recipients]);

  useEffect(() => {
    if (wordData.length === 0 || !containerRef.current) return;

    const width = containerRef.current.clientWidth - 80;
    const height = 500;

    const positioned: WordPosition[] = wordData.map((w, i) => {
      const angle = (i / wordData.length) * Math.PI * 2 * 3;
      const radius = 30 + (i / wordData.length) * Math.min(width, height) * 0.4;
      return {
        text: w.text,
        userId: w.userId,
        size: w.size,
        x: width / 2 + Math.cos(angle) * radius,
        y: height / 2 + Math.sin(angle) * radius,
        rotate: (Math.random() - 0.5) * 20,
      };
    });

    setWords(positioned);
  }, [wordData]);

  return (
    <section className="w-full bg-[var(--color-bg-spotlight)] relative overflow-hidden">
      <div className="px-4 sm:px-10 lg:px-[var(--spacing-page-x)] py-10 lg:py-16">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="font-[family-name:var(--font-montserrat)] text-3xl lg:text-4xl font-bold leading-tight text-[var(--color-accent-gold)]">
            {data.totalKudos} {kudosLabel}
          </div>

          {/* Search */}
          <div className="relative">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] w-5 h-5" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="
                pl-10 pr-4 py-2 rounded
                bg-transparent border border-[var(--color-border-gold)]
                font-[family-name:var(--font-montserrat)] text-sm font-bold text-white
                placeholder:text-[var(--color-text-muted)]
                focus:border-[var(--color-accent-gold)] focus:outline-none
                w-full sm:w-[200px]
              "
            />
          </div>
        </div>

        {/* Word cloud */}
        <div
          ref={containerRef}
          className="relative w-full h-[400px] lg:h-[500px] overflow-hidden"
          aria-label="Kudos Spotlight Board"
        >
          {/* Fade overlays */}
          <div
            className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
            style={{ background: "linear-gradient(90deg, var(--color-bg-spotlight) 0%, transparent 100%)" }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
            style={{ background: "linear-gradient(270deg, var(--color-bg-spotlight) 0%, transparent 100%)" }}
          />

          {/* Names */}
          <svg className="w-full h-full" viewBox={`0 0 ${containerRef.current?.clientWidth ?? 1000} 500`}>
            {words.map((w) => {
              const isHighlighted = filteredSearch && w.text.toLowerCase().includes(filteredSearch);
              const isDimmed = filteredSearch && !isHighlighted;

              return (
                <text
                  key={w.userId}
                  x={w.x}
                  y={w.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  transform={`rotate(${w.rotate}, ${w.x}, ${w.y})`}
                  className="font-[family-name:var(--font-montserrat)] font-bold cursor-pointer transition-opacity duration-200"
                  style={{
                    fontSize: `${w.size}px`,
                    fill: isHighlighted ? "#FFEA9E" : "#FFFFFF",
                    opacity: isDimmed ? 0.2 : 1,
                  }}
                >
                  {w.text}
                </text>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
