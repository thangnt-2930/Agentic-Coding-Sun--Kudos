"use client";

import { useState, useEffect, useCallback } from "react";
import { TargetIcon } from "@/components/icons/TargetIcon";
import { useScrollspy } from "@/hooks/use-scrollspy";
import type { AwardCategory } from "@/data/awards";

interface AwardsSidebarProps {
  awards: AwardCategory[];
  labels: Record<string, string>;
}

export function AwardsSidebar({ awards, labels }: AwardsSidebarProps) {
  const sectionIds = awards.map((a) => a.slug);
  const [scrollspyEnabled, setScrollspyEnabled] = useState(true);
  const { activeId, setActiveId } = useScrollspy(sectionIds, {
    enabled: scrollspyEnabled,
  });

  // Handle hash anchor on mount
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && sectionIds.includes(hash)) {
      setActiveId(hash);
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, [sectionIds, setActiveId]);

  const handleClick = useCallback(
    (slug: string) => {
      setScrollspyEnabled(false);
      setActiveId(slug);
      document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => setScrollspyEnabled(true), 800);
    },
    [setActiveId]
  );

  return (
    <>
      {/* Desktop sidebar */}
      <nav
        role="navigation"
        aria-label="Award categories navigation"
        className="hidden lg:flex flex-col gap-2 w-[260px] sticky top-[100px] self-start shrink-0"
      >
        {awards.map((award) => {
          const isActive = activeId === award.slug;
          return (
            <button
              key={award.slug}
              type="button"
              onClick={() => handleClick(award.slug)}
              aria-current={isActive ? "true" : undefined}
              className={`flex items-center gap-3 px-4 py-3 border-l-[3px] rounded-r-lg text-base transition-all duration-200 cursor-pointer font-[family-name:var(--font-montserrat)] ${
                isActive
                  ? "border-[var(--color-accent-gold)] text-[var(--color-accent-gold)] font-bold bg-[var(--color-accent-gold)]/[0.08]"
                  : "border-transparent text-white/70 font-semibold hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              <TargetIcon className="w-5 h-5 shrink-0" />
              <span className="text-left">{labels[award.titleKey] ?? award.titleKey}</span>
            </button>
          );
        })}
      </nav>

      {/* Mobile horizontal tab bar */}
      <nav
        role="navigation"
        aria-label="Award categories navigation"
        className="lg:hidden sticky top-[80px] z-10 bg-[var(--color-bg-primary)] border-b border-[var(--color-accent-gold)]/15 overflow-x-auto"
      >
        <div className="flex gap-2 px-4 py-3">
          {awards.map((award) => {
            const isActive = activeId === award.slug;
            return (
              <button
                key={award.slug}
                type="button"
                onClick={() => handleClick(award.slug)}
                aria-current={isActive ? "true" : undefined}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm transition-all duration-200 cursor-pointer font-[family-name:var(--font-montserrat)] ${
                  isActive
                    ? "bg-[var(--color-accent-gold)]/15 text-[var(--color-accent-gold)] font-bold"
                    : "text-white/70 font-semibold hover:text-white"
                }`}
              >
                {labels[award.titleKey] ?? award.titleKey}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
