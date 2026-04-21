"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { DisplaySectionHeader } from "./DisplaySectionHeader";
import { SearchIcon } from "@/components/icons/SearchIcon";
import type { SpotlightData } from "@/types/live-board";

interface SpotlightBoardProps {
  subtitle: string;
  title: string;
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
}

export function SpotlightBoard({ subtitle, title, data, kudosLabel, searchPlaceholder }: SpotlightBoardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [words, setWords] = useState<WordPosition[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredSearch = searchQuery.toLowerCase().trim();

  const wordData = useMemo(() => {
    if (data.recipients.length === 0) return [];

    const maxCount = Math.max(...data.recipients.map((r) => r.kudosCount));
    const minSize = 14;
    const maxSize = 36;

    return data.recipients.slice(0, 200).map((r) => ({
      text: r.name,
      userId: r.userId,
      size: minSize + ((r.kudosCount / Math.max(maxCount, 1)) * (maxSize - minSize)),
    }));
  }, [data.recipients]);

  useEffect(() => {
    if (wordData.length === 0 || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight || 600;

    // Deterministic pseudo-random based on userId hash for stable layout per user
    const hash = (s: string) => {
      let h = 0;
      for (let i = 0; i < s.length; i++) {
        h = ((h << 5) - h + s.charCodeAt(i)) | 0;
      }
      return Math.abs(h);
    };

    // Grid-based distribution to spread words across the full area
    const count = wordData.length;
    const cols = Math.ceil(Math.sqrt((count * width) / height));
    const rows = Math.ceil(count / cols);
    const cellW = width / cols;
    const cellH = height / rows;

    const positioned: WordPosition[] = wordData.map((w, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const h = hash(w.userId);
      // Jitter within cell (bounded) for organic look
      const jitterX = ((h % 1000) / 1000 - 0.5) * cellW * 0.6;
      const jitterY = (((h >> 10) % 1000) / 1000 - 0.5) * cellH * 0.6;
      return {
        text: w.text,
        userId: w.userId,
        size: w.size,
        x: col * cellW + cellW / 2 + jitterX,
        y: row * cellH + cellH / 2 + jitterY,
      };
    });

    setWords(positioned);
  }, [wordData]);

  return (
    <section className="w-full">
      {/* Section header outside the dark board */}
      <div className="px-4 sm:px-10 lg:px-[var(--spacing-page-x)] mb-8 lg:mb-10">
        <DisplaySectionHeader subtitle={subtitle} title={title} />
      </div>

      {/* Spotlight board container */}
      <div className="w-full bg-[var(--color-bg-spotlight)] relative overflow-hidden">
        <div className="px-4 sm:px-10 lg:px-[var(--spacing-page-x)] py-10 lg:py-16">
          {/* Header row: kudos counter + search */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div className="font-[family-name:var(--font-montserrat)] text-[36px] font-bold leading-[44px] text-[var(--color-accent-gold)]">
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
                  pl-10 pr-4 py-2 rounded-[var(--radius-sm)]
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
            className="relative w-full h-[500px] lg:h-[600px] overflow-hidden"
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

          {/* Names with floating animation ("chạy chữ") */}
          <svg className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {words.map((w, i) => {
              const isHighlighted = filteredSearch && w.text.toLowerCase().includes(filteredSearch);
              const isDimmed = filteredSearch && !isHighlighted;
              // Staggered animation: vary duration 6-10s and delay per word
              const duration = 6 + (i % 5);
              const delay = (i * 0.35) % 4;
              const altClass = i % 2 === 0 ? "" : " spotlight-name--alt";

              return (
                <text
                  key={w.userId}
                  x={w.x}
                  y={w.y}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className={`spotlight-name${altClass} font-[family-name:var(--font-montserrat)] font-bold cursor-pointer transition-opacity duration-200`}
                  style={{
                    fontSize: `${w.size}px`,
                    fill: isHighlighted ? "#FFEA9E" : "#FFFFFF",
                    opacity: isDimmed ? 0.2 : 1,
                    animationDuration: `${duration}s`,
                    animationDelay: `${delay}s`,
                  }}
                >
                  {w.text}
                </text>
              );
            })}
          </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
