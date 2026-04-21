"use client";

import { useEffect, useRef, useState } from "react";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import type { Hashtag } from "@/types/live-board";

interface HashtagPickerPopoverProps {
  selectedIds: string[];
  onSelect: (hashtag: Hashtag) => void;
  onClose: () => void;
}

export function HashtagPickerPopover({
  selectedIds,
  onSelect,
  onClose,
}: HashtagPickerPopoverProps) {
  const [query, setQuery] = useState("");
  const debounced = useDebouncedValue(query, 250);
  const [options, setOptions] = useState<Hashtag[]>([]);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const url = `/api/hashtags${debounced ? `?search=${encodeURIComponent(debounced)}` : ""}`;
    fetch(url)
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (cancelled) return;
        setOptions(Array.isArray(data) ? data : []);
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [debounced]);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) onClose();
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [onClose]);

  const filtered = options.filter((o) => !selectedIds.includes(o.id));
  const normalized = query.trim().toLowerCase();
  const canCreate =
    normalized.length > 0 &&
    /^[\p{L}\p{N}_-]+$/u.test(normalized) &&
    !filtered.some((o) => o.name.toLowerCase() === normalized) &&
    selectedIds.length < 5;

  async function handleCreate() {
    if (creating) return;
    setCreating(true);
    try {
      const res = await fetch("/api/hashtags", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: normalized }),
      });
      if (res.ok) {
        const created = (await res.json()) as Hashtag;
        onSelect(created);
        onClose();
      }
    } finally {
      setCreating(false);
    }
  }

  return (
    <div
      ref={ref}
      style={{ zIndex: "var(--z-dropdown-above-modal)" }}
      className="absolute left-0 top-full mt-1 w-72 rounded-lg border border-[var(--color-border-gold)] bg-white shadow-lg"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Tìm hoặc tạo hashtag"
        className="w-full px-3 py-2 border-b border-[var(--color-border-gold)] outline-none text-sm font-[family-name:var(--font-montserrat)]"
      />
      <ul className="max-h-56 overflow-auto">
        {loading && (
          <li className="px-3 py-2 text-sm text-[var(--color-text-muted)]">Đang tải…</li>
        )}
        {!loading && filtered.length === 0 && !canCreate && (
          <li className="px-3 py-2 text-sm text-[var(--color-text-muted)]">Không tìm thấy</li>
        )}
        {filtered.map((h) => (
          <li key={h.id}>
            <button
              type="button"
              onClick={() => {
                onSelect(h);
                onClose();
              }}
              className="block w-full text-left px-3 py-2 text-sm font-[family-name:var(--font-montserrat)] hover:bg-[var(--color-accent-gold-10)]"
            >
              #{h.name}
            </button>
          </li>
        ))}
        {canCreate && (
          <li>
            <button
              type="button"
              disabled={creating}
              onClick={handleCreate}
              className="block w-full text-left px-3 py-2 text-sm font-[family-name:var(--font-montserrat)] text-[var(--color-link-accent)] hover:bg-[var(--color-accent-gold-10)]"
            >
              {creating ? "Đang tạo…" : `+ Tạo hashtag "${normalized}"`}
            </button>
          </li>
        )}
      </ul>
    </div>
  );
}
