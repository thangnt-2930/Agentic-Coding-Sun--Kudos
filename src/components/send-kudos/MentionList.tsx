"use client";

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useState,
} from "react";
import type { UserSummary } from "@/types/live-board";

export interface MentionListHandle {
  onKeyDown: (props: { event: KeyboardEvent }) => boolean;
}

interface MentionListProps {
  items: UserSummary[];
  command: (item: { id: string; label: string }) => void;
}

export const MentionList = forwardRef<MentionListHandle, MentionListProps>(
  function MentionList({ items, command }, ref) {
    const [selectedIndex, setSelectedIndex] = useState(0);

    useEffect(() => setSelectedIndex(0), [items]);

    const selectItem = (index: number) => {
      const item = items[index];
      if (item) command({ id: item.id, label: item.name });
    };

    useImperativeHandle(ref, () => ({
      onKeyDown: ({ event }) => {
        if (event.key === "ArrowUp") {
          setSelectedIndex((i) => (i + items.length - 1) % items.length);
          return true;
        }
        if (event.key === "ArrowDown") {
          setSelectedIndex((i) => (i + 1) % items.length);
          return true;
        }
        if (event.key === "Enter") {
          selectItem(selectedIndex);
          return true;
        }
        return false;
      },
    }));

    return (
      <div
        style={{ zIndex: "var(--z-dropdown-above-modal)" }}
        className="rounded-lg border border-[var(--color-border-gold)] bg-white shadow-lg min-w-[200px] max-h-64 overflow-auto"
      >
        {items.length === 0 && (
          <div className="px-3 py-2 text-sm text-[var(--color-text-muted)]">
            Không tìm thấy người dùng
          </div>
        )}
        {items.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => selectItem(i)}
            onMouseEnter={() => setSelectedIndex(i)}
            className={`block w-full text-left px-3 py-2 text-sm font-[family-name:var(--font-montserrat)] ${
              i === selectedIndex ? "bg-[var(--color-accent-gold-10)]" : ""
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
    );
  },
);
